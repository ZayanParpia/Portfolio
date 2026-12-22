  rule {
    name     = "BlockDirectoryTraversal"
    priority = 1

    override_action {
      none {}
    }

    statement {
      managed_rule_group_statement {
        name        = "AWSManagedRulesCommonRuleSet"
        vendor_name = "AWS"

        rule_action_override {
          name = "GenericLFI_URIPATH"

          action_to_use {
            block {}
          }
        }
      }
    }