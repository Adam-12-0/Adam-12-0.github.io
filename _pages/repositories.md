---
layout: page
permalink: /repositories/
title: repositories
description: Public repositories with ownership and collaboration details.
nav: true
nav_order: 4
---

<style>
  .repo-section {
    margin-top: 1.5rem;
  }

  .repo-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(265px, 1fr));
    gap: 1rem;
    margin-top: 0.8rem;
  }

  .repo-card {
    border: 1px solid var(--global-divider-color);
    border-radius: 14px;
    padding: 1rem;
    background:
      linear-gradient(135deg, rgba(52, 152, 219, 0.08), rgba(46, 204, 113, 0.08)),
      var(--global-bg-color);
    box-shadow: 0 6px 22px rgba(0, 0, 0, 0.08);
  }

  .repo-title {
    margin: 0 0 0.35rem 0;
    font-size: 1.02rem;
    line-height: 1.2;
  }

  .repo-title a {
    text-decoration: none;
  }

  .repo-title a:hover {
    text-decoration: underline;
  }

  .repo-meta {
    margin-top: 0.7rem;
    font-size: 0.9rem;
    color: var(--global-text-color-light);
    line-height: 1.35;
  }

  .repo-summary {
    margin: 0;
    min-height: 2.5em;
  }
</style>

{% assign owner_user = site.data.repositories.github_users | first %}
{% assign owned_count = site.data.public_repos.owned | size %}
{% assign member_count = site.data.public_repos.member_public | size %}

<p>
  GitHub user: <strong>{{ owner_user }}</strong><br />
  Public repositories found: <strong>{{ owned_count }}</strong> owned, <strong>{{ member_count }}</strong> collaborator/member repositories.
</p>

<div class="repo-section">
  <h3>Owned Repositories</h3>
  <div class="repo-grid">
    {% for repo in site.data.public_repos.owned %}
      <article class="repo-card">
        <h4 class="repo-title"><a href="{{ repo.url }}" target="_blank">{{ repo.full_name }}</a></h4>
        <p class="repo-summary">{{ repo.description }}</p>
        <div class="repo-meta">
          <div>Created: {{ repo.created_at | date: "%b %d, %Y" }}</div>
          <div>Last push: {{ repo.pushed_at | date: "%b %d, %Y" }}</div>
          <div>Stars: {{ repo.stars }}</div>
        </div>
      </article>
    {% endfor %}
  </div>
</div>

{% if member_count > 0 %}

  <div class="repo-section">
    <h3>Collaborator / Member Repositories (Public)</h3>
    <div class="repo-grid">
      {% for repo in site.data.public_repos.member_public %}
        <article class="repo-card">
          <h4 class="repo-title"><a href="{{ repo.url }}" target="_blank">{{ repo.full_name }}</a></h4>
          <p class="repo-summary">{{ repo.description }}</p>
          <div class="repo-meta">
            <div>Owner: {{ repo.owner }}</div>
            <div>Created: {{ repo.created_at | date: "%b %d, %Y" }}</div>
            <div>Last push: {{ repo.pushed_at | date: "%b %d, %Y" }}</div>
            <div>Stars: {{ repo.stars }}</div>
          </div>
        </article>
      {% endfor %}
    </div>
  </div>
{% endif %}
