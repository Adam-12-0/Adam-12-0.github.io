---
layout: page
title: OmniToM - Benchmarking Theory of Mind in LLMs
description: NeurIPS 2026 accepted paper, project page, and benchmark release for explicit belief-structure evaluation of Theory of Mind in LLMs.
img: assets/img/projects/omnitom_paper_preview.png
importance: 1
category: research
github: https://github.com/BridgeAI-Lab/OMNITOM
keywords: OmniToM, Theory of Mind, large language models, LLM evaluation, belief modeling, social reasoning, benchmark, arXiv, Adam Bawatneh
---

**OmniToM** is my NeurIPS 2026 accepted paper and benchmark release for evaluating Theory of Mind in large language models through explicit belief-structure modeling rather than endpoint question answering alone.

![First page preview of the OmniToM arXiv preprint](/assets/img/projects/omnitom_paper_preview.png)

## Paper

- **Title:** OmniToM: Benchmarking Theory of Mind in LLMs via Explicit Belief Modeling
- **Authors:** Adam Bawatneh, Sagar Sapkota, Amrit Singh Bedi, Santu Karmaker, Mubarak Shah
- **arXiv:** <a href="https://arxiv.org/abs/2605.26322" target="_blank">arXiv:2605.26322</a>
- **PDF:** <a href="https://arxiv.org/pdf/2605.26322" target="_blank">arXiv PDF</a>
- **Project page:** <a href="https://bridgeai-lab.github.io/OMNITOM/" target="_blank">bridgeai-lab.github.io/OMNITOM</a>
- **Dataset:** <a href="https://huggingface.co/datasets/BridgeAI-Lab/omnitom-benchmark" target="_blank">Hugging Face</a>
- **Code and benchmark release:** <a href="https://github.com/BridgeAI-Lab/OMNITOM" target="_blank">BridgeAI-Lab/OMNITOM</a>

## What OmniToM Measures

Most Theory of Mind benchmarks score the final answer to a social-reasoning question. OmniToM asks a deeper diagnostic question: can a model recover the underlying beliefs that each actor holds, including mistaken, inferred, or nested beliefs?

The benchmark uses a two-stage evaluation:

- **Stage 1, Belief Extraction:** recover the actor-specific belief propositions needed to explain a story's social dynamics.
- **Stage 2, Belief Labeling:** assign each belief a seven-dimensional schema label covering recursive order, truth status, knowledge access, representation, content type, mental source, and context.

![OmniToM two-stage belief modeling workflow](/assets/img/projects/omnitom_pipeline.png)

## Dataset and Evaluation

- Built from **895** ToMBench-derived stories.
- Includes **22,343** labeled belief propositions.
- Uses a human-calibrated LLM-assisted annotation pipeline.
- Evaluates both open-weight and API model families under zero-shot prompting.
- Public release includes the benchmark JSONL file, Hugging Face dataset card, Croissant metadata, prompt builders, and replication scripts.

## Main Finding

OmniToM reveals an actor-specific belief-tracking bottleneck. Current LLMs can often work with explicit belief structures once they are given, but struggle more when they must construct those belief structures from raw narrative text. In the paper's zero-shot evaluation, belief labeling reaches **85.95%** accuracy, while belief extraction peaks at **57.69%** F1.

## Why It Matters

Endpoint QA can hide whether a model actually tracked who knew what, when they knew it, and how that information became part of an actor's mental state. OmniToM makes those intermediate representations inspectable, giving researchers a sharper tool for diagnosing social reasoning failures in LLMs.
