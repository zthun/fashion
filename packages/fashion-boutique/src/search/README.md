# Search

[Back to Fashion Boutique](../../README.md)

Update a data request with a search string and return to its first page.

## Exports

| Export                         | Kind      | Description                                                                          |
| ------------------------------ | --------- | ------------------------------------------------------------------------------------ |
| [`ZSearch`](./search.tsx#L23)  | Function  | Renders a search field that updates a data request and returns it to its first page. |
| [`IZSearch`](./search.tsx#L14) | Interface | Props for editing the search text in a data request.                                 |

Search changes commit through the underlying text input on blur or Enter. The
new request preserves other settings and sets the page to 1.

## Usage

```tsx
import { ZGridView, ZSearch } from "@zthun/fashion-boutique";
import { ZDataRequestBuilder, ZDataSourceStatic } from "@zthun/helpful-query";
import { useState } from "react";

const source = new ZDataSourceStatic(["Alpha", "Beta", "Gamma"]);
export function SearchableResults() {
  const [request, setRequest] = useState(() =>
    new ZDataRequestBuilder().build(),
  );
  return (
    <>
      <ZSearch
        label="Search results"
        value={request}
        onValueChange={setRequest}
      />
      <ZGridView
        dataSource={source}
        value={request}
        renderItem={(item) => <p key={item}>{item}</p>}
      />
    </>
  );
}
```
