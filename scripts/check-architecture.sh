#!/bin/sh
# Checks the import rules in .harness/rules/layer-boundaries.md. Run from the repo root.
[ -d src ] || { echo "check-architecture: no src/ here" >&2; exit 1; }
red=0
report() {  # <rule> <matches>
  [ -z "$2" ] || { red=1; printf 'rule %s:\n%s\n' "$1" "$2" >&2; }
}
imports() {  # <folder> <forbidden layers, as a regex>
  grep -rnE --include='*.ts' --include='*.tsx' \
    "(from|import|import\(|require\()[[:space:]]*['\"](@/|(\.\.?/)+)($2)(/|['\"])" "$1"
}
report 1 "$(imports src/types 'app|components|actions|lib|config'; imports src/config 'app|components|actions|lib')"
report 2 "$(imports src/lib 'app|components|actions')"
report 3 "$(imports src/components/ui 'app|actions|config|components/[^u/][^/]*|components/u[^i/][^/]*')"
report 4 "$(imports src/actions 'app|components')"
report 5 "$(imports src/components 'app')"
report 6 "$(grep -rn 'process\.env' src | grep -vE '^src/(lib|actions)/')"
[ "$red" = 1 ] || echo "boundaries clean"
exit "$red"
