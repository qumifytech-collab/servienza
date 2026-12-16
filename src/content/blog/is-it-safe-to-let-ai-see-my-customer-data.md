---
title: Is it safe to let AI see my customer data? Five questions to ask any vendor
description: Before you let an "AI assistant" read your customer list, invoices and schedule, ask who the model provider is, whether your data trains it, what the assistant can change, whether it shows its work, and who can see the answers. Here's what good answers look like — and ours.
date: 2026-12-15
tags: [AI, privacy, security, Servienza AI]
---

Your customer list is the business. Addresses, gate codes, phone numbers, who pays late, what you charge each of them. So when a product offers an AI assistant that "knows your business", the right reflex is to ask what that means before switching it on.

Here are the five questions worth asking any vendor — software you already use, or one you're evaluating — and what a good answer sounds like. We've put our own answers under each, because we'd rather you check than take our word.

## 1. Which AI company actually sees the data?

Almost no small-business software runs its own model. Your question goes to one of a handful of providers — Anthropic, OpenAI, Google, and a few others — and the vendor's privacy policy should name which one. If it doesn't, ask. "We use AI" without a name usually means they haven't thought about it, or don't want you to.

**Ours:** Anthropic (the Claude models). It's named in our [privacy policy](/privacy) alongside every other sub-processor — Stripe, Twilio, QuickBooks and the rest.

## 2. Does my data train the model?

This is the one people worry about, and it has a clear answer in most cases: the big providers offer *commercial* terms for businesses building products, and those terms prohibit using the customer's data to train models. Consumer chat products (the free ChatGPT or Claude apps) are different — they may use your conversations to improve the model unless you opt out. The question to ask the vendor is: "Are you on commercial API terms, and do those terms exclude training?"

**Ours:** Yes, commercial API terms; Anthropic's prohibit training on customer content. Your questions and the records used to answer them are processed to give you the answer, and that's all.

## 3. What can the assistant change?

A read-only assistant can embarrass you by being wrong. An assistant with write access can cost you: a cancelled appointment text sent by mistake, a price edited, a payment taken. Ask what actions it can take on its own, and how you'd find out and undo it.

**Ours:** none. Servienza AI looks things up — customers, schedule, invoices, estimates, agreements, service requests, service reports — and answers. It cannot move a job, send a message, edit a record or touch money. When we add actions, each will need your confirmation, one at a time.

## 4. Does it show its work?

A confident paragraph with no source is how AI goes wrong quietly. A good assistant tells you what it looked at ("Looked up invoices"), says when a list is complete, and says when it can't tell — for example, two customer records with the same name.

**Ours:** every answer that came from a lookup says so underneath; the assistant is told to say when data is ambiguous or incomplete rather than guess. If you ask something it has no tool for, it says it can't, rather than inventing.

![Each answer carries the lookup it came from, and the assistant flags ambiguity instead of guessing.](/screens/web-assistant.jpg)

## 5. Who inside my company can use it, and what do they see?

An assistant that answers "who owes us money?" is an owner's tool. A technician asking it should see their own jobs, not the company's receivables. Ask whether the assistant respects the same permissions as the rest of the app.

**Ours:** it does — it answers with the same access the person asking has. Owners see everything; technicians see their own work. Nothing becomes visible through the chat that wasn't visible in the app.

## The questions that aren't worth worrying about

- **"Will the AI leak my data to other customers?"** On commercial API terms, each request is processed separately; nothing from your account is in the model. The risk to think about is the vendor's own security, which is the same risk as before AI.
- **"Can it be tricked into giving up data?"** Only data the asking user could already see in the app. That's why question 5 matters more than clever prompts.

## A reasonable policy for a small company

Turn it on for the owner first. Use it for lookups — who owes, what's on today, what did we do there — for a month. Read the grey "looked up" lines. Then decide whether to open it to the crew. That's exactly how we've rolled it out ourselves, and why Servienza AI is read-only and in early access rather than everywhere at once.

*Related: [What AI can actually do for a one-truck service business](/blog/what-ai-can-do-for-a-small-service-business) · [20 questions to ask your business](/blog/20-questions-to-ask-your-service-business)*
