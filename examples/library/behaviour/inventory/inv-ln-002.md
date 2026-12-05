---
id: inv-ln-002
title: LN-002 Two extensions unless reserved
ref: LN-002
target: fix
build: as_target
---

## Assessment

The legacy system ignores reservations when extending. That contradicts the process description and lets members keep reserved media; the rebuild checks reservations.

## Change

A loan can no longer be extended while someone else has reserved the medium.
