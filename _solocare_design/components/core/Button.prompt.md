A warm, friendly button for primary and secondary actions across SoloCare admin and customer surfaces.

```jsx
<Button variant="primary" size="md" icon={<CalendarIcon/>}>Book appointment</Button>
<Button variant="secondary">Cancel</Button>
<Button variant="whatsapp" icon={<WhatsAppIcon/>}>Send WhatsApp</Button>
```

Variants: `primary` (clay), `accent` (sage), `secondary` (outline), `ghost`, `danger`, `whatsapp`. Sizes: `sm` / `md` / `lg`. Props: `icon`, `iconRight`, `block`, `loading`, `disabled`. Use `whatsapp` only for genuine WhatsApp actions.
