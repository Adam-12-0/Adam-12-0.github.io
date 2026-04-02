---
layout: page
title: BIAS-101 - Mitigating Bias in UCF-101
description: Dataset-level demographic bias auditing and rebalancing pipeline for action recognition.
img: assets/img/7.jpg
importance: 3
category: research
---

**BIAS-101** investigated demographic bias in the UCF-101 action-recognition dataset and introduced mitigation steps.

## Highlights

- Audited bias dimensions including gender, age, race, body type, and hair color.
- Built a multimodal annotation pipeline with CLIP/LLaVA and majority-vote smoothing.
- Quantified bias with Chi-Square testing and a Dominance Ratio metric.
- Filtered 85k+ videos via YouTube API and added 2k+ clips for rebalancing.
- Improved dataset diversity to support stronger fairness and generalization.

## Resources

- Repository: <a href="https://github.com/Adam-12-0/BIAS-101" target="_blank">Adam-12-0/BIAS-101</a>
- Research paper: <a href="/assets/files/projects/bias101_paper.pdf" target="_blank">PDF</a>
