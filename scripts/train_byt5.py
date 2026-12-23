#!/usr/bin/env python3
"""
Fine-tune google/byt5-small for bidirectional Lao <-> Lao Karaoke transliteration.
ByT5 operates on raw UTF-8 bytes, so it handles Lao script, chat abbreviations,
and stuck-together words without needing a Lao tokenizer.

Requirements (run in Google Colab GPU or local Python env):
    pip install transformers datasets accelerate torch

Usage:
    python scripts/train_byt5.py --data data/train_augmented.jsonl --out models/byt5-lao-karaoke
"""

import argparse
import json
from pathlib import Path


def parse_args():
    p = argparse.ArgumentParser()
    p.add_argument("--model", default="google/byt5-small")
    p.add_argument("--data", default="data/train_augmented.jsonl")
    p.add_argument("--out", default="models/byt5-lao-karaoke")
    p.add_argument("--epochs", type=int, default=8)
    p.add_argument("--batch-size", type=int, default=8)
    p.add_argument("--lr", type=float, default=3e-4)
    p.add_argument("--max-length", type=int, default=128)
    return p.parse_args()


def load_pairs(path: Path):
    rows = []
    for line in path.read_text(encoding="utf-8").splitlines():
        if not line.strip():
            continue
        r = json.loads(line)
        prefix = "k2l: " if r["direction"] == "karaoke_to_lao" else f"l2k[{r.get('style', 'chat')}]: "
        rows.append({"input_text": prefix + r["input"], "target_text": r["target"]})
    return rows


def main():
    args = parse_args()
    data_path = Path(args.data)
    if not data_path.exists():
        raise FileNotFoundError(f"Dataset not found: {data_path}. Run scripts/augment_dataset.py first.")

    # Lazy imports so script can be inspected without torch installed
    from datasets import Dataset
    from transformers import (
        AutoModelForSeq2SeqLM,
        AutoTokenizer,
        DataCollatorForSeq2Seq,
        Seq2SeqTrainer,
        Seq2SeqTrainingArguments,
    )

    pairs = load_pairs(data_path)
    split_idx = max(1, int(len(pairs) * 0.9))
    train_ds = Dataset.from_list(pairs[:split_idx])
    eval_ds = Dataset.from_list(pairs[split_idx:] or pairs[-1:])

    tokenizer = AutoTokenizer.from_pretrained(args.model)
    model = AutoModelForSeq2SeqLM.from_pretrained(args.model)

    def preprocess(batch):
        model_inputs = tokenizer(batch["input_text"], max_length=args.max_length, truncation=True)
        labels = tokenizer(text_target=batch["target_text"], max_length=args.max_length, truncation=True)
        model_inputs["labels"] = labels["input_ids"]
        return model_inputs

    train_tok = train_ds.map(preprocess, batched=True)
    eval_tok = eval_ds.map(preprocess, batched=True)

    train_args = Seq2SeqTrainingArguments(
        output_dir=args.out,
        eval_strategy="epoch",
        save_strategy="epoch",
        learning_rate=args.lr,
        per_device_train_batch_size=args.batch_size,
        per_device_eval_batch_size=args.batch_size,
        num_train_epochs=args.epochs,
        weight_decay=0.01,
        predict_with_generate=True,
        logging_steps=10,
        save_total_limit=2,
    )

    trainer = Seq2SeqTrainer(
        model=model,
        args=train_args,
        train_dataset=train_tok,
        eval_dataset=eval_tok,
        processing_class=tokenizer,
        data_collator=DataCollatorForSeq2Seq(tokenizer, model=model),
    )

    trainer.train()
    trainer.save_model(args.out)
    tokenizer.save_pretrained(args.out)
    print(f"Saved fine-tuned model to {args.out}")


if __name__ == "__main__":
    main()
