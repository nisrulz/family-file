# Print

Read this before you change `assets/css/print.css` or the print markup.

- The print stylesheet targets A4. Print from the browser dialog.
- Page 1 is the summary and breaks after itself.
- The wizard is hidden in print. `.print-sheet` is hidden on screen and shown in
  print. It contains the summary and every section.
- Empty sections are hidden unless `body.print-all` is set. The checkbox in the
  Settings popup controls that class.
- List rows print as a wrapped line with a small label before each value. This
  avoids clipped text.
- Empty cells are hidden with `:has(input:placeholder-shown)`. Identity and
  review rows keep their blank lines on purpose.
- Never put a fixed width on a list cell. Values must wrap.
- Both the wizard and the print sheet render the same fields. `FieldControl`
  adds an id prefix (`print-` in the print sheet) to keep ids unique. Do not
  remove it.
- Print renders the sections and lists for the saved mode. Fields hidden in
  self mode (`first_relation`, `prepared_by`) do not print. On page 1, self
  mode prints the person's own name after "Prepared by".

## Check

- Run `make test-e2e`.
- Print a page and look for clipped values and an empty second page.
- Use `#print-field-...` in a test. `#field-...` is the wizard copy.
