# Import a deck into Anki

The CSV in `flashcards/` imports directly into Anki.

1. Open Anki and select or create the target deck.
2. Choose **File > Import** (Ctrl+Shift+I, or Cmd+Shift+I on macOS) and select the CSV file. The file is UTF-8 plain text.
3. Configure the import:
   - **Note type**: `Basic` imports only Front and Back. To keep the Extra column, use a note type with `Front`, `Back` and `Extra` fields (see below).
   - **Deck**: your target deck.
   - **Field separator**: Comma.
   - **Field mapping**: column 1 → Front, column 2 → Back, column 3 → Extra (only if the note type has it), column 4 → Tags.
   - **Allow HTML**: enable it so `<br>` tags render as line breaks.
4. Select **Import**.

Tags let you filter notes by exam, domain or topic.

## Optional: note type with an Extra field

1. **Tools > Manage Note Types > Add > Clone: Basic**, and name it, for example, "Flashcard with Extra".
2. Under **Fields**, add a field named `Extra`.
3. Under **Cards**, add `{{Extra}}` to the back template, for example:

   ```text
   {{FrontSide}}
   <hr id=answer>
   {{Back}}
   {{#Extra}}
   <br><br>
   <div style="color: #666; font-size: 90%;">{{Extra}}</div>
   {{/Extra}}
   ```
