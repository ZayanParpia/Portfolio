# AWS WAF Per-IP Rate-Limit Rule

The WAF rate-based rule blocks a source IP when it sends more than 100 requests
within a 60-second evaluation window:

```hcl
rule {
  name     = "rate-limit-per-ip"
  priority = 1

  action {
    block {}
  }

  statement {
    rate_based_statement {
      limit                 = 100
      aggregate_key_type    = "IP"
      evaluation_window_sec = 60
    }
  }

  visibility_config {
    cloudwatch_metrics_enabled = true
    metric_name                = "rate-limit-per-ip"
    sampled_requests_enabled   = true
  }
}
```

`aggregate_key_type = "IP"` makes AWS WAF count requests separately for each
source IP. When an IP's request rate exceeds the limit, the `block` action
rejects its requests. WAF reevaluates the rate over the configured window, so
the block is temporary while the IP remains over the limit; this rule does not
set a separate fixed ban duration.

The visibility settings enable the `rate-limit-per-ip` CloudWatch metric and
sampled requests for monitoring. The full WAF configuration is in
[`build/waf.tf`](../../build/waf.tf).
