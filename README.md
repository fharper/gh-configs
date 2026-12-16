# gh-configs

Common configurations for some GitHub Actions I'm using in multiple projects:

- [.commitlintrc.js](.commitlintrc.js): legacy configurations for [commitlint](https://github.com/conventional-changelog/commitlint), for repositories not using `.commitlintrc.mjs` yet.
- [.commitlintrc.mjs](.commitlintrc.mjs): configurations for [commitlint](https://github.com/conventional-changelog/commitlint).
- [.eslintrc.yml](.eslintrc.yml): legacy configurations for [ESLint](https://github.com/eslint/eslint), for repositories not using `eslint.config.mjs` yet.
- [.linkspector.yml](.linkspector.yml): configurations for [Linkspector](https://github.com/UmbrellaDocs/linkspector).
- [.markdownlinkcheck.json](.markdownlinkcheck.json): configurations for the [github-action-markdown-link-check](https://github.com/gaurav-nelson/github-action-markdown-link-check) GitHub Action.
- [.markdownlint.json](.markdownlint.json): configurations for the [markdownlint-cli2-action](https://github.com/DavidAnson/markdownlint-cli2-action) GitHub Actions.
- [.stylelintrc](.stylelintrc): configurations for [Stylelint](https://github.com/stylelint/stylelint).
- [.swift-format](.swift-format): configurations for [swift-format](https://github.com/swiftlang/swift-format), used by the Check Swift workflow from my repository template.
- [.tflint.hcl](.tflint.hcl): configurations for [TFLint](https://github.com/terraform-linters/tflint).
- [.vale.ini](.vale.ini): configurations for [Vale](https://github.com/vale-cli/vale), with the custom styles and accepted words in [styles](styles).
- [.yamllint.yml](.yamllint.yml): configurations for [yamllint](https://github.com/adrienverge/yamllint).
- [eslint.config.mjs](eslint.config.mjs): configurations for [ESLint](https://github.com/eslint/eslint).

It prevents me from having to update all repositories when I change something that should apply to all my repositories (i.e: add a link pattern to ignore when linting Markdown links or enforce a specific rule for Markdown linting).

> I could have sync the files to other repositories when modified versions are pushed to this one, but I want to prevent modifying the configurations directly in a specific repository by mistake, or having an external contributor submitting a change.

## How to use

In the GitHub Actions using one of the configuration file, I'm using the [wget](https://github.com/fharper/wget) GitHub Action as a step to download the configuration file as follow:

```yaml
- name: Download .markdownlint.json
  uses: suisei-cn/actions-download-file@v1.4.0
  with:
    url: "https://raw.githubusercontent.com/fharper/gh-configs/main/.markdownlint.json"
```
