---
layout: page
title: CADS - Context-Aware Detection of Specialized Language
permalink: /projects/cads/
description: Ongoing REU NLP research mentorship on detecting context-dependent slang and specialized language.
img: assets/img/projects/cads_architecture.png
importance: 0
category: research
keywords: NLP, specialized language, slang detection, language models, REU, context-aware detection
---

**CADS** is an ongoing NLP research project on detecting slang, jargon, acronyms, and other specialized language whose meaning depends on context. I mentor undergraduate REU student Valerie Lopez on the project.

## Approach

CADS uses translation instability to generate candidate terms, then evaluates them with three parallel detectors: surface clues, masked-language-model likelihood, and agreement among language models defining each candidate in context. A logistic-regression model combines the detector scores.

![CADS context-aware detection pipeline](/assets/img/projects/cads_architecture.png)

## Findings

The report records an F1 score of 80.1 on GenZ-A for the learned detector fusion. Evaluation on additional domains and multilingual datasets showed that the system does not yet transfer reliably, which motivates further calibration and evaluation.

The project draws on foundational NLP methods, including machine translation, text classification, masked language modeling, named entity recognition, fuzzy string matching, semantic similarity, and classifier fusion.
