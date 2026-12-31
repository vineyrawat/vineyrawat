---
title: "The index worked. The query was still slow."
description: "How I took an ERPNext count query from 134+ seconds to 61 ms, and why the index alone wasn't enough."
pubDate: 2026-12-31
tags: ["erpnext", "frappe", "mariadb", "performance"]
draft: false
---

Three or four people were testing an ERPNext setup with a React frontend. API calls got slower, then everything froze.

It was a staging server, but the data was real-sized: over 37,000 sales invoices for one company. If four testers could lock it up, a real team had no chance.

**The result:** a count query that had been running for 134 seconds now returns in 0.061.

## The server looked bored

CPU was mostly idle. Memory was under 40%. It looked like a machine with nothing to do.

`iostat` told a different story:

| Metric | Value |
| --- | --- |
| CPU doing work | 6.6% |
| CPU idle | 36.8% |
| CPU waiting on disk | **54.6%** |

The server wasn't short of CPU. It was waiting on the disk.

## Finding the query

`SHOW PROCESSLIST` in MariaDB showed the culprit, still running after 134 seconds:

```sql
SELECT count(name)
FROM `tabSales Invoice`
WHERE company = '...'
  AND workflow_state = '...'
  AND docstatus != 2;
```

It's an ordinary query, the kind behind a number on a list view. There was an index on `company` and `posting_date`, but nothing covered `workflow_state`. With only a couple of companies in the table, filtering by company barely narrowed anything.

## Fix one: the obvious index

```sql
ALTER TABLE `tabSales Invoice`
ADD INDEX idx_company_workflow_docstatus
  (company(100), workflow_state(50), docstatus);
```

`EXPLAIN` confirmed that MariaDB was using it. I ran the query again.

It hung. I had to kill it.

## Why the index wasn't enough

Two things were still wrong.

**The index still left a lot of reading.** `EXPLAIN` estimated about 15,400 matching rows. Because the index stores only a prefix of the text columns, MariaDB also had to visit the table rows to check them.

**There was almost nowhere to keep those rows in memory.** The MariaDB config was close to untouched. `innodb_buffer_pool_size`, the memory InnoDB uses to cache data and indexes, was commented out, so it was on the default of 128 MB. The server had 7.6 GB of RAM, with 5.4 GB available.

Meanwhile, eight queries were hitting the same table at once, all fighting over the same slow disk.

## Fix two: memory, plus the other missing indexes

I raised the buffer pool to about half the server's RAM:

```ini
[mysqld]
innodb_buffer_pool_size = 4G
```

Then I indexed the other filters that kept appearing in the stuck queries:

```sql
ALTER TABLE `tabSales Invoice`
ADD INDEX idx_company_return_debit
  (company(100), is_return, is_debit_note);
```

## The result

| | Before | After |
| --- | --- | --- |
| Invoice count by workflow state | 134+ s, still running | **0.061 s** |
| Invoice count excluding returns and debit notes | among the stuck queries | **0.055 s** |

This isn't a lab benchmark. The "before" number comes from a server under load, and I changed the config and the indexes together, so I can't say how much each one contributed. I can say that the first index alone didn't fix it.

## What I took from it

1. **Low CPU doesn't mean healthy.** Check I/O wait before you pay for a bigger server.
2. **"Uses the index" doesn't mean "fast".** Look at how many rows it still has to read, then time the real query.
3. **Check the database defaults early.** The RAM was already there and already paid for. MariaDB just hadn't been told to use it.
4. **Put indexes in code.** An index added by hand is easy to lose on the next server. In Frappe, `frappe.db.add_index` inside a patch keeps it with the app:

```python
import frappe

def execute():
    frappe.db.add_index(
        "Sales Invoice",
        ["company(100)", "workflow_state(50)", "docstatus"],
        "idx_company_workflow_docstatus",
    )
```

---

*Is your ERPNext slow while the server looks idle? [Tell me what you're seeing](/#contact).*
