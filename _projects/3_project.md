---
layout: page
title: BIAS-101 - Mitigating Bias in UCF-101
description: Dataset-level demographic bias auditing and rebalancing pipeline for action recognition.
img: assets/img/projects/bias101_cover.png
importance: 3
category: research
---

**BIAS-101** investigated demographic bias in UCF-101 and introduced rebalancing and auditing steps for stronger fairness and generalization.

![BIAS-101 paper overview](/assets/img/projects/bias101_cover.png)

## Highlights

- Audited bias dimensions including gender, age, race, body type, and hair color.
- Built a CLIP/LLaVA annotation workflow with majority-vote smoothing.
- Quantified bias with Chi-Square testing and a Dominance Ratio metric.
- Filtered 85k+ videos via YouTube API and added 2k+ clips for rebalancing.

## Resources

- Repository: <a href="https://github.com/Adam-12-0/BIAS-101" target="_blank">Adam-12-0/BIAS-101</a>
- Research paper: <a href="/assets/files/projects/bias101_paper.pdf" target="_blank">PDF</a>
