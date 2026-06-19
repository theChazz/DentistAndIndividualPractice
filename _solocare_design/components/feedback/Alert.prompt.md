Inline banner for confirmations, warnings and errors.

```jsx
<Alert tone="warning" title="Stage 4 load-shedding 18:00–20:30" icon={<ZapIcon/>}>
  Running on backup power. Card machine may be offline — cash & EFT still work.
</Alert>
```
Tones: info, success, warning, danger. Pass `onClose` for a dismiss button.
