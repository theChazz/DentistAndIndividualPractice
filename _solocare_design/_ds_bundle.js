/* @ds-bundle: {"format":3,"namespace":"SoloCareDesignSystem_9d440b","components":[{"name":"Avatar","sourcePath":"components/core/Avatar.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"StatCard","sourcePath":"components/core/StatCard.jsx"},{"name":"PaymentTag","sourcePath":"components/domain/PaymentTag.jsx"},{"name":"StatusPill","sourcePath":"components/domain/StatusPill.jsx"},{"name":"Alert","sourcePath":"components/feedback/Alert.jsx"},{"name":"EmptyState","sourcePath":"components/feedback/EmptyState.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"NavItem","sourcePath":"components/navigation/NavItem.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"}],"sourceHashes":{"components/core/Avatar.jsx":"2e7b654afaa8","components/core/Badge.jsx":"77f33106355c","components/core/Button.jsx":"db6d25e5a72b","components/core/Card.jsx":"b8668f605987","components/core/IconButton.jsx":"f524245eca0a","components/core/StatCard.jsx":"d5906b379e53","components/domain/PaymentTag.jsx":"cd71e20964e5","components/domain/StatusPill.jsx":"33c8f3430297","components/feedback/Alert.jsx":"68e10fecefd7","components/feedback/EmptyState.jsx":"f6d7ad190c3a","components/forms/Checkbox.jsx":"e83b3a8f8e33","components/forms/Input.jsx":"2797b44903d8","components/forms/Select.jsx":"227266b3ea0e","components/forms/Switch.jsx":"7c0db98956ed","components/navigation/NavItem.jsx":"d111f49a2adb","components/navigation/Tabs.jsx":"7a55b0f8042b","ui_kits/_shared/icons.jsx":"64a00406d807","ui_kits/dentist/Dashboard.jsx":"16d053a5c9d1","ui_kits/dentist/Diary.jsx":"41900644aacf","ui_kits/dentist/Messages.jsx":"79fa99151b1d","ui_kits/dentist/PatientRecord.jsx":"00e920ea3f60","ui_kits/dentist/Payment.jsx":"76e6d6bb6261","ui_kits/dentist/Reports.jsx":"1586454f5a1d","ui_kits/dentist/data.jsx":"31cceed11f1a","ui_kits/dentist/shell.jsx":"bd67ca721c6d","ui_kits/practitioner/CustomerBooking.jsx":"e99252e3977b","ui_kits/practitioner/OwnerScreens.jsx":"61bdbb39bfc8","ui_kits/practitioner/Phone.jsx":"4943be68628e","ui_kits/practitioner/data.jsx":"b19b99e89a1c"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.SoloCareDesignSystem_9d440b = window.SoloCareDesignSystem_9d440b || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Avatar.jsx
try { (() => {
/** Patient / staff avatar with initials fallback and warm tinted background. */
function Avatar({
  name = '',
  src = null,
  size = 40,
  tone = 'auto',
  style = {}
}) {
  const initials = name.split(' ').filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase() || '?';
  const tints = [['var(--clay-100)', 'var(--clay-700)'], ['var(--sage-100)', 'var(--sage-700)'], ['var(--amber-100)', 'var(--amber-700)'], ['var(--blue-100)', 'var(--blue-700)']];
  let pick = tints[0];
  if (tone === 'auto') {
    let h = 0;
    for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) % tints.length;
    pick = tints[h];
  } else {
    pick = {
      clay: tints[0],
      sage: tints[1],
      amber: tints[2],
      blue: tints[3]
    }[tone] || tints[0];
  }
  return /*#__PURE__*/React.createElement("span", {
    style: {
      width: size,
      height: size,
      borderRadius: '50%',
      flexShrink: 0,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: src ? 'var(--sand-200)' : pick[0],
      color: pick[1],
      fontFamily: 'var(--font-sans)',
      fontWeight: 700,
      fontSize: size * 0.38,
      overflow: 'hidden',
      ...style
    }
  }, src ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: name,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  }) : initials);
}
Object.assign(__ds_scope, { Avatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
/** Small status / category label. Tones map to semantic + payment colors. */
function Badge({
  tone = 'neutral',
  variant = 'soft',
  icon = null,
  children,
  style = {}
}) {
  const tones = {
    neutral: {
      soft: ['var(--sand-100)', 'var(--sand-700)'],
      solid: ['var(--sand-700)', '#fff']
    },
    brand: {
      soft: ['var(--clay-50)', 'var(--clay-700)'],
      solid: ['var(--brand)', '#fff']
    },
    accent: {
      soft: ['var(--sage-50)', 'var(--sage-700)'],
      solid: ['var(--accent)', '#fff']
    },
    success: {
      soft: ['var(--success-soft)', 'var(--success-text)'],
      solid: ['var(--success)', '#fff']
    },
    warning: {
      soft: ['var(--warning-soft)', 'var(--warning-text)'],
      solid: ['var(--warning)', '#fff']
    },
    danger: {
      soft: ['var(--danger-soft)', 'var(--danger-text)'],
      solid: ['var(--danger)', '#fff']
    },
    info: {
      soft: ['var(--info-soft)', 'var(--info-text)'],
      solid: ['var(--info)', '#fff']
    },
    whatsapp: {
      soft: ['var(--whatsapp-soft)', 'var(--whatsapp-text)'],
      solid: ['var(--whatsapp)', '#fff']
    }
  };
  const [bg, color] = (tones[tone] || tones.neutral)[variant];
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5,
      height: 24,
      padding: '0 9px',
      background: bg,
      color,
      fontFamily: 'var(--font-sans)',
      fontSize: 12,
      fontWeight: 600,
      lineHeight: 1,
      borderRadius: 'var(--radius-pill)',
      whiteSpace: 'nowrap',
      ...style
    }
  }, icon, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * SoloCare Button — warm, friendly primary action control.
 * Variants: primary (clay), accent (sage), secondary (outline), ghost, danger.
 */
function Button({
  variant = 'primary',
  size = 'md',
  icon = null,
  iconRight = null,
  block = false,
  loading = false,
  disabled = false,
  type = 'button',
  children,
  style = {},
  ...rest
}) {
  const sizes = {
    sm: {
      fontSize: 13,
      padding: '0 14px',
      height: 34,
      gap: 7,
      radius: 'var(--radius-md)'
    },
    md: {
      fontSize: 15,
      padding: '0 18px',
      height: 44,
      gap: 8,
      radius: 'var(--radius-md)'
    },
    lg: {
      fontSize: 16,
      padding: '0 24px',
      height: 52,
      gap: 10,
      radius: 'var(--radius-lg)'
    }
  };
  const palettes = {
    primary: {
      bg: 'var(--brand)',
      color: 'var(--text-on-brand)',
      border: 'transparent',
      hover: 'var(--brand-hover)'
    },
    accent: {
      bg: 'var(--accent)',
      color: '#fff',
      border: 'transparent',
      hover: 'var(--accent-hover)'
    },
    secondary: {
      bg: 'var(--surface-card)',
      color: 'var(--text-strong)',
      border: 'var(--border-default)',
      hover: 'var(--surface-hover)'
    },
    ghost: {
      bg: 'transparent',
      color: 'var(--text-body)',
      border: 'transparent',
      hover: 'var(--surface-hover)'
    },
    danger: {
      bg: 'var(--danger)',
      color: '#fff',
      border: 'transparent',
      hover: 'var(--red-600)'
    },
    whatsapp: {
      bg: 'var(--whatsapp)',
      color: '#fff',
      border: 'transparent',
      hover: '#1FB857'
    }
  };
  const s = sizes[size] || sizes.md;
  const p = palettes[variant] || palettes.primary;
  const [hover, setHover] = React.useState(false);
  const isDisabled = disabled || loading;
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    disabled: isDisabled,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: block ? 'flex' : 'inline-flex',
      width: block ? '100%' : 'auto',
      alignItems: 'center',
      justifyContent: 'center',
      gap: s.gap,
      height: s.height,
      padding: s.padding,
      fontFamily: 'var(--font-sans)',
      fontSize: s.fontSize,
      fontWeight: 600,
      lineHeight: 1,
      letterSpacing: '-0.01em',
      color: p.color,
      background: hover && !isDisabled ? p.hover : p.bg,
      border: `1.5px solid ${p.border === 'transparent' ? 'transparent' : p.border}`,
      borderRadius: s.radius,
      cursor: isDisabled ? 'not-allowed' : 'pointer',
      opacity: isDisabled ? 0.55 : 1,
      boxShadow: variant === 'secondary' || variant === 'ghost' ? 'none' : 'var(--shadow-xs)',
      transition: 'background var(--dur-fast) var(--ease-soft), transform var(--dur-fast) var(--ease-soft)',
      transform: hover && !isDisabled ? 'translateY(-1px)' : 'none',
      whiteSpace: 'nowrap',
      ...style
    }
  }, rest), loading ? /*#__PURE__*/React.createElement("span", {
    style: {
      width: 15,
      height: 15,
      border: '2px solid currentColor',
      borderTopColor: 'transparent',
      borderRadius: '50%',
      animation: 'sc-spin 0.7s linear infinite',
      opacity: 0.9
    }
  }) : icon, children, iconRight, /*#__PURE__*/React.createElement("style", null, `@keyframes sc-spin{to{transform:rotate(360deg)}}`));
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Base surface container. The SoloCare card recipe: soft warm shadow, subtle border, generous radius. */
function Card({
  as = 'div',
  pad = true,
  interactive = false,
  elevated = false,
  children,
  style = {},
  ...rest
}) {
  const Tag = as;
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement(Tag, _extends({
    onMouseEnter: interactive ? () => setHover(true) : undefined,
    onMouseLeave: interactive ? () => setHover(false) : undefined,
    style: {
      background: 'var(--surface-card)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--card-radius)',
      boxShadow: elevated ? 'var(--shadow-lg)' : hover ? 'var(--shadow-md)' : 'var(--shadow-sm)',
      padding: pad ? 'var(--card-pad)' : 0,
      transition: 'box-shadow var(--dur-base) var(--ease-soft), transform var(--dur-base) var(--ease-soft)',
      transform: interactive && hover ? 'translateY(-2px)' : 'none',
      cursor: interactive ? 'pointer' : 'default',
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Square icon-only button — toolbars, table rows, mobile headers. */
function IconButton({
  variant = 'ghost',
  size = 'md',
  label,
  children,
  style = {},
  ...rest
}) {
  const sizes = {
    sm: 32,
    md: 40,
    lg: 48
  };
  const dim = sizes[size] || sizes.md;
  const palettes = {
    ghost: {
      bg: 'transparent',
      color: 'var(--text-muted)',
      hover: 'var(--surface-hover)'
    },
    soft: {
      bg: 'var(--brand-soft)',
      color: 'var(--brand-soft-text)',
      hover: 'var(--clay-100)'
    },
    solid: {
      bg: 'var(--brand)',
      color: '#fff',
      hover: 'var(--brand-hover)'
    },
    outline: {
      bg: 'var(--surface-card)',
      color: 'var(--text-body)',
      hover: 'var(--surface-hover)'
    }
  };
  const p = palettes[variant] || palettes.ghost;
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("button", _extends({
    "aria-label": label,
    title: label,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      width: dim,
      height: dim,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: hover ? p.hover : p.bg,
      color: p.color,
      border: variant === 'outline' ? '1.5px solid var(--border-default)' : '1.5px solid transparent',
      borderRadius: 'var(--radius-md)',
      cursor: 'pointer',
      transition: 'background var(--dur-fast) var(--ease-soft)',
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/StatCard.jsx
try { (() => {
/** Dashboard metric tile. Big mono number, optional delta and icon chip. */
function StatCard({
  label,
  value,
  sub = null,
  delta = null,
  deltaTone = 'success',
  icon = null,
  accent = 'clay',
  style = {}
}) {
  const chip = {
    clay: ['var(--clay-50)', 'var(--clay-600)'],
    sage: ['var(--sage-50)', 'var(--sage-600)'],
    amber: ['var(--amber-50)', 'var(--amber-600)'],
    blue: ['var(--blue-50)', 'var(--blue-600)']
  }[accent] || ['var(--clay-50)', 'var(--clay-600)'];
  const dt = {
    success: 'var(--success-text)',
    danger: 'var(--danger-text)',
    neutral: 'var(--text-muted)'
  }[deltaTone];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface-card)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-sm)',
      padding: 20,
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: 'var(--text-muted)'
    }
  }, label), icon && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 34,
      height: 34,
      borderRadius: 'var(--radius-md)',
      background: chip[0],
      color: chip[1],
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, icon)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontFeatureSettings: '"tnum" 1',
      fontSize: 30,
      fontWeight: 500,
      color: 'var(--text-strong)',
      lineHeight: 1,
      whiteSpace: 'nowrap'
    }
  }, value), delta && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: dt
    }
  }, delta)), sub && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12.5,
      color: 'var(--text-subtle)'
    }
  }, sub));
}
Object.assign(__ds_scope, { StatCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/StatCard.jsx", error: String((e && e.message) || e) }); }

// components/domain/PaymentTag.jsx
try { (() => {
/** Payment-method tag for the SA mix: medical aid, cash, card, EFT, SnapScan. */
function PaymentTag({
  method = 'cash',
  label,
  style = {}
}) {
  const map = {
    medicalaid: ['Medical Aid', 'var(--blue-50)', 'var(--blue-700)'],
    cash: ['Cash', 'var(--green-50)', 'var(--green-700)'],
    card: ['Card', 'var(--clay-50)', 'var(--clay-700)'],
    eft: ['EFT', 'var(--sage-50)', 'var(--sage-700)'],
    snapscan: ['SnapScan', 'var(--amber-50)', 'var(--amber-700)']
  };
  const [defLabel, bg, color] = map[method] || map.cash;
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      height: 24,
      padding: '0 10px',
      background: bg,
      color,
      borderRadius: 'var(--radius-sm)',
      fontSize: 12,
      fontWeight: 700,
      whiteSpace: 'nowrap',
      ...style
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "13",
    height: "13",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "2",
    y: "5",
    width: "20",
    height: "14",
    rx: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M2 10h20"
  })), label || defLabel);
}
Object.assign(__ds_scope, { PaymentTag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/domain/PaymentTag.jsx", error: String((e && e.message) || e) }); }

// components/domain/StatusPill.jsx
try { (() => {
/** Appointment / queue status pill with a leading dot. Encodes the SoloCare workflow states. */
function StatusPill({
  status = 'pending',
  style = {}
}) {
  const map = {
    confirmed: ['Confirmed', 'var(--success-soft)', 'var(--success-text)', 'var(--success)'],
    pending: ['Pending', 'var(--warning-soft)', 'var(--warning-text)', 'var(--warning)'],
    walkin: ['Walk-in', 'var(--sage-50)', 'var(--sage-700)', 'var(--sage-500)'],
    arrived: ['Arrived', 'var(--info-soft)', 'var(--info-text)', 'var(--info)'],
    inchair: ['In chair', 'var(--clay-50)', 'var(--clay-700)', 'var(--clay-500)'],
    completed: ['Completed', 'var(--sand-100)', 'var(--sand-700)', 'var(--sand-500)'],
    cancelled: ['Cancelled', 'var(--danger-soft)', 'var(--danger-text)', 'var(--danger)'],
    noshow: ['No-show', 'var(--red-50)', 'var(--red-700)', 'var(--red-500)']
  };
  const [label, bg, color, dot] = map[status] || map.pending;
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      height: 24,
      padding: '0 10px 0 8px',
      background: bg,
      color,
      borderRadius: 'var(--radius-pill)',
      fontSize: 12,
      fontWeight: 600,
      whiteSpace: 'nowrap',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 7,
      height: 7,
      borderRadius: '50%',
      background: dot,
      flexShrink: 0
    }
  }), label);
}
Object.assign(__ds_scope, { StatusPill });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/domain/StatusPill.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Alert.jsx
try { (() => {
/** Inline message banner. Tones map to semantic colors. */
function Alert({
  tone = 'info',
  title,
  icon = null,
  onClose = null,
  children,
  style = {}
}) {
  const map = {
    info: ['var(--info-soft)', 'var(--info-text)', 'var(--blue-200, #CBDDF5)'],
    success: ['var(--success-soft)', 'var(--success-text)', 'var(--green-100)'],
    warning: ['var(--warning-soft)', 'var(--warning-text)', 'var(--amber-100)'],
    danger: ['var(--danger-soft)', 'var(--danger-text)', 'var(--red-100)']
  };
  const [bg, color, border] = map[tone] || map.info;
  return /*#__PURE__*/React.createElement("div", {
    role: "status",
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'flex-start',
      padding: '14px 16px',
      background: bg,
      border: `1px solid ${border}`,
      borderRadius: 'var(--radius-md)',
      color,
      ...style
    }
  }, icon && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      marginTop: 1,
      flexShrink: 0
    }
  }, icon), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      gap: 3
    }
  }, title && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 700
    }
  }, title), children && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13.5,
      color,
      opacity: 0.92
    }
  }, children)), onClose && /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    "aria-label": "Dismiss",
    style: {
      border: 'none',
      background: 'transparent',
      color,
      cursor: 'pointer',
      padding: 2,
      opacity: 0.7,
      display: 'inline-flex'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.2",
    strokeLinecap: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M18 6 6 18M6 6l12 12"
  }))));
}
Object.assign(__ds_scope, { Alert });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Alert.jsx", error: String((e && e.message) || e) }); }

// components/feedback/EmptyState.jsx
try { (() => {
/** Friendly empty state — icon chip, message and optional action. */
function EmptyState({
  icon = null,
  title,
  message,
  action = null,
  style = {}
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      textAlign: 'center',
      gap: 12,
      padding: '40px 24px',
      ...style
    }
  }, icon && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 56,
      height: 56,
      borderRadius: 'var(--radius-xl)',
      background: 'var(--brand-soft)',
      color: 'var(--brand)',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, icon), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 4,
      maxWidth: 320
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 18,
      fontWeight: 600,
      color: 'var(--text-strong)'
    }
  }, title), message && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      color: 'var(--text-muted)',
      lineHeight: 1.5
    }
  }, message)), action);
}
Object.assign(__ds_scope, { EmptyState });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/EmptyState.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
/** Checkbox with label. Controlled via `checked`/`onChange` or uncontrolled. */
function Checkbox({
  label,
  description,
  checked,
  defaultChecked,
  onChange,
  disabled = false,
  style = {}
}) {
  const [internal, setInternal] = React.useState(defaultChecked || false);
  const isOn = checked !== undefined ? checked : internal;
  const toggle = () => {
    if (disabled) return;
    if (checked === undefined) setInternal(!isOn);
    onChange && onChange(!isOn);
  };
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      gap: 10,
      alignItems: description ? 'flex-start' : 'center',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.55 : 1,
      ...style
    },
    onClick: toggle
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 20,
      height: 20,
      flexShrink: 0,
      borderRadius: 'var(--radius-xs)',
      border: `1.5px solid ${isOn ? 'var(--brand)' : 'var(--border-strong)'}`,
      background: isOn ? 'var(--brand)' : 'var(--surface-card)',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'all var(--dur-fast) var(--ease-soft)',
      marginTop: description ? 1 : 0
    }
  }, isOn && /*#__PURE__*/React.createElement("svg", {
    width: "13",
    height: "13",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "#fff",
    strokeWidth: "3.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M20 6 9 17l-5-5"
  }))), (label || description) && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 2
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14.5,
      fontWeight: 500,
      color: 'var(--text-strong)'
    }
  }, label), description && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12.5,
      color: 'var(--text-subtle)'
    }
  }, description)));
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Text input with optional leading icon, label and helper/error text. */
function Input({
  label,
  hint,
  error,
  icon = null,
  suffix = null,
  required = false,
  id,
  style = {},
  ...rest
}) {
  const inputId = id || `in-${Math.random().toString(36).slice(2, 8)}`;
  const [focus, setFocus] = React.useState(false);
  const borderColor = error ? 'var(--danger)' : focus ? 'var(--brand)' : 'var(--border-default)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: inputId,
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: 'var(--text-body)'
    }
  }, label, required && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--danger)',
      marginLeft: 2
    }
  }, "*")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      height: 44,
      padding: '0 12px',
      background: 'var(--surface-card)',
      border: `1.5px solid ${borderColor}`,
      borderRadius: 'var(--radius-md)',
      boxShadow: focus ? error ? '0 0 0 3px rgb(197 56 74 / 0.18)' : 'var(--shadow-focus)' : 'none',
      transition: 'border-color var(--dur-fast), box-shadow var(--dur-fast)'
    }
  }, icon && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-subtle)',
      display: 'inline-flex'
    }
  }, icon), /*#__PURE__*/React.createElement("input", _extends({
    id: inputId,
    onFocus: e => {
      setFocus(true);
      rest.onFocus && rest.onFocus(e);
    },
    onBlur: e => {
      setFocus(false);
      rest.onBlur && rest.onBlur(e);
    }
  }, rest, {
    style: {
      flex: 1,
      border: 'none',
      outline: 'none',
      background: 'transparent',
      fontFamily: 'var(--font-sans)',
      fontSize: 15,
      color: 'var(--text-strong)',
      minWidth: 0
    }
  })), suffix && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-subtle)',
      fontSize: 13,
      fontFamily: 'var(--font-mono)'
    }
  }, suffix)), (hint || error) && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12.5,
      color: error ? 'var(--danger-text)' : 'var(--text-subtle)'
    }
  }, error || hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Native select styled to match SoloCare inputs. */
function Select({
  label,
  hint,
  error,
  required = false,
  children,
  id,
  style = {},
  ...rest
}) {
  const selId = id || `sel-${Math.random().toString(36).slice(2, 8)}`;
  const [focus, setFocus] = React.useState(false);
  const borderColor = error ? 'var(--danger)' : focus ? 'var(--brand)' : 'var(--border-default)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: selId,
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: 'var(--text-body)'
    }
  }, label, required && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--danger)',
      marginLeft: 2
    }
  }, "*")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("select", _extends({
    id: selId,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false)
  }, rest, {
    style: {
      width: '100%',
      height: 44,
      padding: '0 38px 0 12px',
      appearance: 'none',
      WebkitAppearance: 'none',
      background: 'var(--surface-card)',
      border: `1.5px solid ${borderColor}`,
      borderRadius: 'var(--radius-md)',
      fontFamily: 'var(--font-sans)',
      fontSize: 15,
      color: 'var(--text-strong)',
      cursor: 'pointer',
      boxShadow: focus ? 'var(--shadow-focus)' : 'none',
      outline: 'none',
      transition: 'border-color var(--dur-fast), box-shadow var(--dur-fast)'
    }
  }), children), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      right: 12,
      top: '50%',
      transform: 'translateY(-50%)',
      pointerEvents: 'none',
      color: 'var(--text-subtle)'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "m6 9 6 6 6-6"
  })))), (hint || error) && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12.5,
      color: error ? 'var(--danger-text)' : 'var(--text-subtle)'
    }
  }, error || hint));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
/** On/off switch. Controlled or uncontrolled. */
function Switch({
  checked,
  defaultChecked,
  onChange,
  disabled = false,
  label,
  style = {}
}) {
  const [internal, setInternal] = React.useState(defaultChecked || false);
  const isOn = checked !== undefined ? checked : internal;
  const toggle = () => {
    if (disabled) return;
    if (checked === undefined) setInternal(!isOn);
    onChange && onChange(!isOn);
  };
  const track = /*#__PURE__*/React.createElement("span", {
    onClick: toggle,
    style: {
      width: 44,
      height: 26,
      borderRadius: 'var(--radius-pill)',
      flexShrink: 0,
      background: isOn ? 'var(--accent)' : 'var(--sand-300)',
      position: 'relative',
      transition: 'background var(--dur-base) var(--ease-soft)',
      cursor: disabled ? 'not-allowed' : 'pointer'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 3,
      left: isOn ? 21 : 3,
      width: 20,
      height: 20,
      borderRadius: '50%',
      background: '#fff',
      boxShadow: 'var(--shadow-sm)',
      transition: 'left var(--dur-base) var(--ease-out)'
    }
  }));
  if (!label) return /*#__PURE__*/React.createElement("span", {
    style: {
      opacity: disabled ? 0.55 : 1,
      ...style
    }
  }, track);
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      opacity: disabled ? 0.55 : 1,
      cursor: disabled ? 'not-allowed' : 'pointer',
      ...style
    }
  }, track, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14.5,
      fontWeight: 500,
      color: 'var(--text-strong)'
    }
  }, label));
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/navigation/NavItem.jsx
try { (() => {
/** Sidebar navigation item with icon, label, active state and optional count badge. */
function NavItem({
  icon = null,
  label,
  active = false,
  count = null,
  onClick,
  style = {}
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 11,
      width: '100%',
      height: 42,
      padding: '0 12px',
      border: 'none',
      borderRadius: 'var(--radius-md)',
      cursor: 'pointer',
      textAlign: 'left',
      background: active ? 'var(--brand-soft)' : hover ? 'var(--surface-hover)' : 'transparent',
      color: active ? 'var(--brand-soft-text)' : 'var(--text-body)',
      fontFamily: 'var(--font-sans)',
      fontSize: 14.5,
      fontWeight: active ? 700 : 500,
      transition: 'background var(--dur-fast) var(--ease-soft)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      color: active ? 'var(--brand)' : 'var(--text-muted)',
      flexShrink: 0
    }
  }, icon), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }, label), count != null && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11.5,
      fontWeight: 700,
      minWidth: 20,
      height: 20,
      padding: '0 6px',
      borderRadius: 'var(--radius-pill)',
      background: active ? 'var(--brand)' : 'var(--sand-200)',
      color: active ? '#fff' : 'var(--text-muted)',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, count));
}
Object.assign(__ds_scope, { NavItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/NavItem.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
/** Tab bar. Controlled (`value`/`onChange`) or uncontrolled. */
function Tabs({
  tabs = [],
  value,
  defaultValue,
  onChange,
  style = {}
}) {
  const [internal, setInternal] = React.useState(defaultValue ?? (tabs[0] && tabs[0].id));
  const active = value !== undefined ? value : internal;
  const select = id => {
    if (value === undefined) setInternal(id);
    onChange && onChange(id);
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 4,
      borderBottom: '1px solid var(--border-subtle)',
      ...style
    }
  }, tabs.map(t => {
    const on = t.id === active;
    return /*#__PURE__*/React.createElement("button", {
      key: t.id,
      onClick: () => select(t.id),
      style: {
        position: 'relative',
        border: 'none',
        background: 'transparent',
        cursor: 'pointer',
        padding: '10px 14px 12px',
        fontFamily: 'var(--font-sans)',
        fontSize: 14.5,
        fontWeight: on ? 700 : 500,
        color: on ? 'var(--text-strong)' : 'var(--text-muted)',
        display: 'inline-flex',
        alignItems: 'center',
        gap: 7
      }
    }, t.icon, t.label, t.count != null && /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11.5,
        fontWeight: 700,
        padding: '1px 7px',
        borderRadius: 'var(--radius-pill)',
        background: on ? 'var(--brand-soft)' : 'var(--surface-sunken)',
        color: on ? 'var(--brand-soft-text)' : 'var(--text-muted)'
      }
    }, t.count), on && /*#__PURE__*/React.createElement("span", {
      style: {
        position: 'absolute',
        left: 8,
        right: 8,
        bottom: -1,
        height: 2.5,
        borderRadius: 2,
        background: 'var(--brand)'
      }
    }));
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// ui_kits/_shared/icons.jsx
try { (() => {
/* Shared Lucide-style icon set for SoloCare UI kits.
 * Exposes window.Icon — <Icon name="calendar" size={20} /> — stroke 2, rounded.
 * Lucide (ISC license) geometry, hand-transcribed; swap for the lucide CDN in production.
 */
const SC_ICON_PATHS = {
  dashboard: 'M3 13h8V3H3zM13 21h8V11h-8zM13 3v6h8V3zM3 21h8v-6H3z',
  calendar: 'M8 2v4M16 2v4M3 10h18M3 4h18v18H3z|rx',
  users: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2|M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8|M22 21v-2a4 4 0 0 0-3-3.87|M16 3.13a4 4 0 0 1 0 7.75',
  queue: 'M3 6h18M3 12h18M3 18h12',
  wallet: 'M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6|M16 12h.01',
  chat: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',
  chart: 'M3 3v18h18|m7 14 4-4 3 3 5-6',
  settings: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6|M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z',
  plus: 'M12 5v14M5 12h14',
  search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16|m21 21-4.3-4.3',
  bell: 'M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9|M10.3 21a1.94 1.94 0 0 0 3.4 0',
  phone: 'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z',
  whatsapp: 'M3 21l1.65-4.5A9 9 0 1 1 12 21a9 9 0 0 1-4.5-1.2L3 21|M8.5 8.5c0 3.5 3.5 7 7 7|M8.5 8.5c.3-1 1.2-1 1.7 0l.6 1.3c.2.5 0 .8-.3 1.1l-.4.4M15.5 15.5c1 .3 1 1.2 0 1.7l-1.3.6c-.5.2-.8 0-1.1-.3l-.4-.4',
  zap: 'M13 2 3 14h9l-1 8 10-12h-9l1-8z',
  check: 'M20 6 9 17l-5-5',
  checkcheck: 'M18 6 7 17l-2-2|m22 10-7.5 7.5L13 16',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18|M12 7v5l3 2',
  chevronRight: 'm9 18 6-6-6-6',
  chevronDown: 'm6 9 6 6 6-6',
  chevronLeft: 'm15 18-6-6 6-6',
  x: 'M18 6 6 18M6 6l12 12',
  more: 'M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2|M19 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2|M5 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2',
  tooth: 'M12 5.5c-1.5-1.2-3.2-1.5-4.5-1.5C5 4 3.5 5.8 3.5 8.4c0 1.6.6 2.7 1.2 4.9.6 2.1.6 4.7 1.8 5.9.7.7 1.7.4 2-.7.4-1.4.5-3.3 1.5-3.3s1.1 1.9 1.5 3.3c.3 1.1 1.3 1.4 2 .7 1.2-1.2 1.2-3.8 1.8-5.9.6-2.2 1.2-3.3 1.2-4.9C18.5 5.8 17 4 14.5 4c-1.3 0-2.5.3-2.5 1.5z',
  pencil: 'M12 20h9|M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z',
  file: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z|M14 2v6h6',
  download: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4|M7 10l5 5 5-5|M12 15V3',
  arrowUp: 'M12 19V5M5 12l7-7 7 7',
  arrowDown: 'M12 5v14M19 12l-7 7-7-7',
  mapPin: 'M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0|M12 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4',
  shield: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
  receipt: 'M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1-2-1z|M8 7h8M8 11h8M8 15h5',
  home: 'M3 9.5 12 3l9 6.5V21a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z',
  scissors: 'M6 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6|M6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6|M20 4 8.12 15.88|M14.47 14.48 20 20|M8.12 8.12 12 12',
  star: 'M12 2l2.9 6.3 6.9.7-5.1 4.6 1.4 6.8L12 17.8 5.9 20.4 7.3 13.6 2.2 9l6.9-.7z',
  user: 'M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2|M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8',
  logout: 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4|M16 17l5-5-5-5|M21 12H9',
  filter: 'M22 3H2l8 9.46V19l4 2v-8.54z',
  refresh: 'M3 12a9 9 0 0 1 15-6.7L21 8|M21 3v5h-5|M21 12a9 9 0 0 1-15 6.7L3 16|M3 21v-5h5'
};
function Icon({
  name,
  size = 20,
  color = 'currentColor',
  strokeWidth = 2,
  fill = false,
  style
}) {
  const raw = SC_ICON_PATHS[name];
  if (!raw) return null;
  const isRect = raw.includes('|rx');
  const segs = raw.replace('|rx', '').split('|');
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: fill ? color : 'none',
    stroke: color,
    strokeWidth: strokeWidth,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    style: style,
    "aria-hidden": "true"
  }, name === 'calendar' ? /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("rect", {
    x: "3",
    y: "4",
    width: "18",
    height: "18",
    rx: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M16 2v4M8 2v4M3 10h18"
  })) : segs.map((d, i) => /*#__PURE__*/React.createElement("path", {
    key: i,
    d: d
  })));
}
window.Icon = Icon;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/_shared/icons.jsx", error: String((e && e.message) || e) }); }

// ui_kits/dentist/Dashboard.jsx
try { (() => {
/* Dentist kit — Dashboard screen. */
const {
  StatCard,
  Card,
  Button,
  StatusPill,
  PaymentTag,
  Avatar,
  Badge
} = window.SoloCareDesignSystem_9d440b;
function Dashboard({
  onNav
}) {
  const d = window.DENTIST_DATA;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 24,
      display: 'flex',
      flexDirection: 'column',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,1fr)',
      gap: 16
    }
  }, d.kpis.map((k, i) => /*#__PURE__*/React.createElement(StatCard, {
    key: i,
    label: k.label,
    value: k.value,
    delta: k.delta,
    deltaTone: k.deltaTone,
    sub: k.sub,
    accent: k.accent,
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: k.icon,
      size: 18
    })
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.55fr 1fr',
      gap: 20,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement(Card, {
    pad: false
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '16px 20px',
      borderBottom: '1px solid var(--border-subtle)'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 16,
      fontWeight: 700,
      color: 'var(--text-strong)'
    }
  }, "Live queue"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: 'var(--text-subtle)'
    }
  }, "5 patients \xB7 Dr Reddy & Dr Naidoo")), /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    variant: "secondary",
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: "plus",
      size: 15
    }),
    onClick: () => onNav('diary')
  }, "Check in walk-in")), /*#__PURE__*/React.createElement("div", null, d.queue.map((q, i) => /*#__PURE__*/React.createElement("div", {
    key: q.id,
    onClick: () => onNav('patient'),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      padding: '13px 20px',
      borderBottom: i < d.queue.length - 1 ? '1px solid var(--border-subtle)' : 'none',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 13,
      color: 'var(--text-muted)',
      width: 52,
      flexShrink: 0
    }
  }, q.time), /*#__PURE__*/React.createElement(Avatar, {
    name: q.name,
    size: 36
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14.5,
      fontWeight: 600,
      color: 'var(--text-strong)'
    }
  }, q.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: 'var(--text-muted)'
    }
  }, q.service, " \xB7 ", q.practitioner)), /*#__PURE__*/React.createElement(PaymentTag, {
    method: q.pay
  }), /*#__PURE__*/React.createElement(StatusPill, {
    status: q.status
  }))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 15,
      fontWeight: 700,
      color: 'var(--text-strong)'
    }
  }, "Needs attention"), /*#__PURE__*/React.createElement(Badge, {
    tone: "danger"
  }, "3")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, [{
    icon: 'shield',
    tone: 'var(--amber-600)',
    bg: 'var(--amber-50)',
    t: '3 medical-aid claims short-paid',
    s: 'Discovery · R 4 220 unrecovered'
  }, {
    icon: 'wallet',
    tone: 'var(--red-500)',
    bg: 'var(--red-50)',
    t: 'Invoice INV-2026-0388 overdue',
    s: '14 days · R 1 980'
  }, {
    icon: 'clock',
    tone: 'var(--blue-500)',
    bg: 'var(--blue-50)',
    t: '12 patients due for 6-month recall',
    s: 'Send WhatsApp nudge'
  }].map((a, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      gap: 11,
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 32,
      height: 32,
      borderRadius: 8,
      background: a.bg,
      color: a.tone,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: a.icon,
    size: 16
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13.5,
      fontWeight: 600,
      color: 'var(--text-strong)'
    }
  }, a.t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--text-muted)'
    }
  }, a.s)))))), /*#__PURE__*/React.createElement(Card, {
    pad: false
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '14px 18px',
      borderBottom: '1px solid var(--border-subtle)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 15,
      fontWeight: 700,
      color: 'var(--text-strong)'
    }
  }, "WhatsApp inbox"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12.5,
      color: 'var(--whatsapp-text)',
      fontWeight: 600,
      cursor: 'pointer'
    },
    onClick: () => onNav('messages')
  }, "Open")), d.messages.slice(0, 2).map((m, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      gap: 11,
      alignItems: 'center',
      padding: '11px 18px',
      borderBottom: i === 0 ? '1px solid var(--border-subtle)' : 'none'
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: m.name,
    size: 34
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13.5,
      fontWeight: 600,
      color: 'var(--text-strong)'
    }
  }, m.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: 'var(--text-muted)',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, m.preview)), m.unread && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 8,
      height: 8,
      borderRadius: '50%',
      background: 'var(--whatsapp)',
      flexShrink: 0
    }
  })))))));
}
window.Dashboard = Dashboard;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/dentist/Dashboard.jsx", error: String((e && e.message) || e) }); }

// ui_kits/dentist/Diary.jsx
try { (() => {
/* Dentist kit — Appointments / Diary screen. */
const {
  Card: DCard,
  Button: DBtn,
  StatusPill: DStatus,
  PaymentTag: DPay,
  Avatar: DAv
} = window.SoloCareDesignSystem_9d440b;
function Diary() {
  const d = window.DENTIST_DATA;
  const statusBg = {
    inchair: 'var(--clay-50)',
    arrived: 'var(--info-soft)',
    confirmed: 'var(--surface-card)',
    walkin: 'var(--sage-50)',
    free: 'transparent'
  };
  const statusBorder = {
    inchair: 'var(--clay-300)',
    arrived: 'var(--blue-200)',
    confirmed: 'var(--border-default)',
    walkin: 'var(--sage-300)',
    free: 'var(--border-subtle)'
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 24,
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      height: '100%'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 4,
      background: 'var(--surface-card)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-md)',
      padding: 3
    }
  }, /*#__PURE__*/React.createElement("button", {
    style: {
      width: 32,
      height: 32,
      border: 'none',
      background: 'transparent',
      borderRadius: 7,
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "chevronLeft",
    size: 17,
    color: "var(--text-muted)"
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--text-strong)',
      padding: '0 8px'
    }
  }, "Mon, 16 Jun"), /*#__PURE__*/React.createElement("button", {
    style: {
      width: 32,
      height: 32,
      border: 'none',
      background: 'transparent',
      borderRadius: 7,
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "chevronRight",
    size: 17,
    color: "var(--text-muted)"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6
    }
  }, ['Day', 'Week'].map((v, i) => /*#__PURE__*/React.createElement("button", {
    key: v,
    style: {
      height: 36,
      padding: '0 14px',
      borderRadius: 'var(--radius-md)',
      border: '1px solid var(--border-subtle)',
      background: i === 0 ? 'var(--brand-soft)' : 'var(--surface-card)',
      color: i === 0 ? 'var(--brand-soft-text)' : 'var(--text-muted)',
      fontWeight: 600,
      fontSize: 13.5,
      cursor: 'pointer'
    }
  }, v))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: 'auto',
      display: 'flex',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(DBtn, {
    variant: "secondary",
    size: "md",
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: "zap",
      size: 15
    })
  }, "Find next available"), /*#__PURE__*/React.createElement(DBtn, {
    size: "md",
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: "plus",
      size: 16
    })
  }, "New appointment"))), /*#__PURE__*/React.createElement(DCard, {
    pad: false,
    style: {
      flex: 1,
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '70px 1fr 1fr',
      borderBottom: '1px solid var(--border-subtle)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '12px 10px'
    }
  }), d.practitioners.map(p => /*#__PURE__*/React.createElement("div", {
    key: p,
    style: {
      padding: '12px 16px',
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      borderLeft: '1px solid var(--border-subtle)'
    }
  }, /*#__PURE__*/React.createElement(DAv, {
    name: p,
    size: 28,
    tone: "sage"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 700,
      color: 'var(--text-strong)'
    }
  }, p), /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 'auto',
      fontSize: 11.5,
      color: 'var(--text-subtle)'
    }
  }, "Chair ", p === 'Dr Reddy' ? '1' : '2')))), /*#__PURE__*/React.createElement("div", {
    style: {
      overflowY: 'auto'
    }
  }, d.diary.map((row, ri) => /*#__PURE__*/React.createElement("div", {
    key: ri,
    style: {
      display: 'grid',
      gridTemplateColumns: '70px 1fr 1fr',
      minHeight: 76,
      borderBottom: ri < d.diary.length - 1 ? '1px solid var(--border-subtle)' : 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '8px 10px',
      fontFamily: 'var(--font-mono)',
      fontSize: 12,
      color: 'var(--text-subtle)'
    }
  }, row.time), row.cols.map((c, ci) => /*#__PURE__*/React.createElement("div", {
    key: ci,
    style: {
      padding: 8,
      borderLeft: '1px solid var(--border-subtle)'
    }
  }, c && c.status !== 'free' && /*#__PURE__*/React.createElement("div", {
    style: {
      background: statusBg[c.status],
      border: `1.5px solid ${statusBorder[c.status]}`,
      borderRadius: 'var(--radius-md)',
      padding: '9px 11px',
      height: '100%',
      boxShadow: 'var(--shadow-xs)',
      cursor: 'grab'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 5
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13.5,
      fontWeight: 700,
      color: 'var(--text-strong)'
    }
  }, c.name), /*#__PURE__*/React.createElement(DStatus, {
    status: c.status
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12.5,
      color: 'var(--text-muted)'
    }
  }, c.service), c.pay && /*#__PURE__*/React.createElement(DPay, {
    method: c.pay
  }))), c && c.status === 'free' && /*#__PURE__*/React.createElement("button", {
    style: {
      width: '100%',
      height: '100%',
      minHeight: 56,
      border: '1.5px dashed var(--border-default)',
      borderRadius: 'var(--radius-md)',
      background: 'transparent',
      color: 'var(--text-subtle)',
      fontSize: 13,
      fontWeight: 600,
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 15
  }), " Available"))))))));
}
window.Diary = Diary;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/dentist/Diary.jsx", error: String((e && e.message) || e) }); }

// ui_kits/dentist/Messages.jsx
try { (() => {
/* Dentist kit — Messages (WhatsApp inbox) screen. */
const {
  Card: MCard,
  Avatar: MAv,
  Button: MBtn,
  Badge: MBadge
} = window.SoloCareDesignSystem_9d440b;
function Messages() {
  const d = window.DENTIST_DATA;
  const [active, setActive] = React.useState(0);
  const tmpl = ['Reminder', 'Confirm booking', 'Running late', 'Recall due'];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 24,
      height: '100%'
    }
  }, /*#__PURE__*/React.createElement(MCard, {
    pad: false,
    style: {
      height: '100%',
      display: 'grid',
      gridTemplateColumns: '320px 1fr',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      borderRight: '1px solid var(--border-subtle)',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '16px 18px',
      borderBottom: '1px solid var(--border-subtle)',
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "whatsapp",
    size: 19,
    color: "var(--whatsapp)"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      fontSize: 16
    }
  }, "WhatsApp"), /*#__PURE__*/React.createElement(MBadge, {
    tone: "whatsapp",
    style: {
      marginLeft: 'auto'
    }
  }, "2 new")), /*#__PURE__*/React.createElement("div", {
    style: {
      overflowY: 'auto'
    }
  }, d.messages.map((m, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    onClick: () => setActive(i),
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'center',
      padding: '13px 18px',
      cursor: 'pointer',
      background: active === i ? 'var(--surface-hover)' : 'transparent',
      borderBottom: '1px solid var(--border-subtle)',
      borderLeft: active === i ? '3px solid var(--whatsapp)' : '3px solid transparent'
    }
  }, /*#__PURE__*/React.createElement(MAv, {
    name: m.name,
    size: 40
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'baseline'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--text-strong)'
    }
  }, m.name), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: 'var(--text-subtle)'
    }
  }, m.time)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: 'var(--text-muted)',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, m.preview)), m.unread && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 9,
      height: 9,
      borderRadius: '50%',
      background: 'var(--whatsapp)',
      flexShrink: 0
    }
  }))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--sand-100)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '13px 20px',
      borderBottom: '1px solid var(--border-subtle)',
      background: 'var(--surface-card)',
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(MAv, {
    name: d.messages[0].name,
    size: 38
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14.5,
      fontWeight: 700,
      color: 'var(--text-strong)'
    }
  }, d.messages[0].name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--text-subtle)'
    }
  }, "082 555 7711 \xB7 linked to patient record")), /*#__PURE__*/React.createElement(MBtn, {
    variant: "secondary",
    size: "sm",
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: "calendar",
      size: 14
    })
  }, "Book from chat")), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflowY: 'auto',
      padding: '20px 24px',
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, d.thread.map((t, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      alignSelf: t.from === 'us' ? 'flex-end' : 'flex-start',
      maxWidth: '70%'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '9px 13px',
      borderRadius: t.from === 'us' ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
      background: t.from === 'us' ? 'var(--whatsapp-soft)' : 'var(--surface-card)',
      border: '1px solid var(--border-subtle)',
      fontSize: 13.5,
      color: 'var(--text-body)',
      lineHeight: 1.45,
      boxShadow: 'var(--shadow-xs)'
    }
  }, t.text), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10.5,
      color: 'var(--text-subtle)',
      marginTop: 3,
      textAlign: t.from === 'us' ? 'right' : 'left',
      display: 'flex',
      gap: 4,
      justifyContent: t.from === 'us' ? 'flex-end' : 'flex-start',
      alignItems: 'center'
    }
  }, t.time, " ", t.from === 'us' && /*#__PURE__*/React.createElement(Icon, {
    name: "checkcheck",
    size: 13,
    color: "var(--whatsapp)"
  }))))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '12px 18px',
      background: 'var(--surface-card)',
      borderTop: '1px solid var(--border-subtle)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 7,
      marginBottom: 10
    }
  }, tmpl.map(t => /*#__PURE__*/React.createElement("span", {
    key: t,
    style: {
      height: 28,
      padding: '0 11px',
      borderRadius: 'var(--radius-pill)',
      background: 'var(--surface-app)',
      border: '1px solid var(--border-subtle)',
      fontSize: 12,
      fontWeight: 600,
      color: 'var(--text-muted)',
      display: 'inline-flex',
      alignItems: 'center',
      cursor: 'pointer'
    }
  }, t))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      height: 44,
      padding: '0 14px',
      background: 'var(--surface-app)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-pill)',
      display: 'flex',
      alignItems: 'center',
      fontSize: 13.5,
      color: 'var(--text-subtle)'
    }
  }, "Type a message\u2026"), /*#__PURE__*/React.createElement("button", {
    style: {
      width: 44,
      height: 44,
      borderRadius: '50%',
      border: 'none',
      background: 'var(--whatsapp)',
      color: '#fff',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "chevronRight",
    size: 20
  })))))));
}
window.Messages = Messages;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/dentist/Messages.jsx", error: String((e && e.message) || e) }); }

// ui_kits/dentist/PatientRecord.jsx
try { (() => {
/* Dentist kit — Patient Record screen. */
const {
  Card: PCard,
  Button: PBtn,
  Tabs: PTabs,
  PaymentTag: PPay,
  Avatar: PAv,
  Badge: PBadge
} = window.SoloCareDesignSystem_9d440b;
function PatientRecord({
  onNav
}) {
  const p = window.DENTIST_DATA.patient;
  const [tab, setTab] = React.useState('overview');
  const field = (label, val) => /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: 'var(--text-subtle)',
      fontWeight: 600,
      textTransform: 'uppercase',
      letterSpacing: '.05em',
      marginBottom: 2
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      color: 'var(--text-strong)',
      fontWeight: 500
    }
  }, val));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 24,
      display: 'flex',
      flexDirection: 'column',
      gap: 18
    }
  }, /*#__PURE__*/React.createElement(PCard, {
    pad: false
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 18,
      padding: '20px 24px'
    }
  }, /*#__PURE__*/React.createElement(PAv, {
    name: p.name,
    size: 64
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 22,
      fontWeight: 700,
      color: 'var(--text-strong)',
      margin: 0
    }
  }, p.name), /*#__PURE__*/React.createElement(PBadge, {
    tone: "info"
  }, p.scheme)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 16,
      marginTop: 5,
      fontSize: 13,
      color: 'var(--text-muted)'
    }
  }, /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement(Icon, {
    name: "phone",
    size: 13,
    style: {
      verticalAlign: -2,
      marginRight: 4
    }
  }), p.cell), /*#__PURE__*/React.createElement("span", null, p.age, " yrs \xB7 ", p.dob), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
      color: 'var(--success-text)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "shield",
    size: 13
  }), " POPIA consent ", p.consent))), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'right'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: 'var(--text-subtle)',
      fontWeight: 600
    }
  }, "BALANCE DUE"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 22,
      fontWeight: 500,
      color: 'var(--clay-700)'
    }
  }, p.balance))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      padding: '0 24px 16px'
    }
  }, /*#__PURE__*/React.createElement(PBtn, {
    size: "md",
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: "calendar",
      size: 15
    })
  }, "Book appointment"), /*#__PURE__*/React.createElement(PBtn, {
    variant: "accent",
    size: "md",
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: "wallet",
      size: 15
    }),
    onClick: () => onNav('payments')
  }, "Take payment"), /*#__PURE__*/React.createElement(PBtn, {
    variant: "whatsapp",
    size: "md",
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: "whatsapp",
      size: 15
    }),
    onClick: () => onNav('messages')
  }, "WhatsApp"), /*#__PURE__*/React.createElement("button", {
    style: {
      marginLeft: 'auto',
      width: 44,
      height: 44,
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-md)',
      background: 'var(--surface-card)',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "more",
    size: 18,
    color: "var(--text-muted)"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '320px 1fr',
      gap: 18,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement(PCard, null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 15,
      fontWeight: 700,
      marginBottom: 14
    }
  }, "Details"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 14
    }
  }, field('ID number', p.id), field('Medical aid', `${p.scheme} · ${p.plan}`), field('Member number', p.memberNo), field('Allergies', p.allergies), field('Address', p.address), field('Next of kin', p.nextOfKin)), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16,
      padding: '11px 13px',
      background: 'var(--sage-50)',
      borderRadius: 'var(--radius-md)',
      display: 'flex',
      gap: 9,
      fontSize: 12.5,
      color: 'var(--sage-700)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "shield",
    size: 15,
    color: "var(--sage-600)",
    style: {
      flexShrink: 0,
      marginTop: 1
    }
  }), /*#__PURE__*/React.createElement("span", null, "Record last viewed by you, today 09:02. Export or delete this patient's data anytime (POPIA)."))), /*#__PURE__*/React.createElement(PCard, {
    pad: false
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '6px 18px 0'
    }
  }, /*#__PURE__*/React.createElement(PTabs, {
    value: tab,
    onChange: setTab,
    tabs: [{
      id: 'overview',
      label: 'Overview'
    }, {
      id: 'appointments',
      label: 'Appointments'
    }, {
      id: 'clinical',
      label: 'Clinical'
    }, {
      id: 'payments',
      label: 'Payments',
      count: 3
    }, {
      id: 'documents',
      label: 'Documents'
    }]
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: 'var(--text-muted)',
      marginBottom: 10
    }
  }, "Visit history"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column'
    }
  }, p.history.map((h, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      padding: '13px 0',
      borderBottom: i < p.history.length - 1 ? '1px solid var(--border-subtle)' : 'none'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 38,
      height: 38,
      borderRadius: 9,
      background: 'var(--clay-50)',
      color: 'var(--clay-600)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "tooth",
    size: 19
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--text-strong)'
    }
  }, h.service), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: 'var(--text-muted)'
    }
  }, h.date, " \xB7 ", h.dr)), /*#__PURE__*/React.createElement(PPay, {
    method: h.pay
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 14,
      fontWeight: 500,
      color: 'var(--text-strong)',
      width: 70,
      textAlign: 'right'
    }
  }, h.amount))))))));
}
window.PatientRecord = PatientRecord;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/dentist/PatientRecord.jsx", error: String((e && e.message) || e) }); }

// ui_kits/dentist/Payment.jsx
try { (() => {
/* Dentist kit — Payment & Claim / Invoice screen. */
const {
  Card: ICard,
  Button: IBtn,
  PaymentTag: IPay,
  Alert: IAlert
} = window.SoloCareDesignSystem_9d440b;
function Payment({
  onNav
}) {
  const inv = window.DENTIST_DATA.invoice;
  const [method, setMethod] = React.useState('cash');
  const methods = [{
    id: 'medicalaid',
    label: 'Medical Aid',
    icon: 'shield'
  }, {
    id: 'cash',
    label: 'Cash',
    icon: 'wallet'
  }, {
    id: 'card',
    label: 'Card',
    icon: 'wallet'
  }, {
    id: 'eft',
    label: 'EFT',
    icon: 'wallet'
  }, {
    id: 'snapscan',
    label: 'SnapScan',
    icon: 'phone'
  }];
  const money = n => 'R ' + n.toLocaleString('en-ZA') + '.00';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 24,
      display: 'grid',
      gridTemplateColumns: '1.5fr 1fr',
      gap: 20,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement(ICard, {
    pad: false
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '18px 22px',
      borderBottom: '1px solid var(--border-subtle)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 17,
      fontWeight: 700,
      color: 'var(--text-strong)'
    }
  }, "Invoice"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 12.5,
      color: 'var(--text-subtle)'
    }
  }, inv.number, " \xB7 ", inv.patient)), /*#__PURE__*/React.createElement("span", {
    style: {
      height: 26,
      padding: '0 11px',
      borderRadius: 'var(--radius-pill)',
      background: 'var(--warning-soft)',
      color: 'var(--warning-text)',
      fontSize: 12,
      fontWeight: 700,
      display: 'inline-flex',
      alignItems: 'center'
    }
  }, "Unpaid")), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '8px 22px'
    }
  }, /*#__PURE__*/React.createElement("table", {
    style: {
      width: '100%',
      borderCollapse: 'collapse',
      fontSize: 14
    }
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", {
    style: {
      textAlign: 'left'
    }
  }, /*#__PURE__*/React.createElement("th", {
    style: {
      padding: '10px 0',
      fontSize: 11,
      textTransform: 'uppercase',
      letterSpacing: '.05em',
      color: 'var(--text-subtle)',
      fontWeight: 700
    }
  }, "Code"), /*#__PURE__*/React.createElement("th", {
    style: {
      fontSize: 11,
      textTransform: 'uppercase',
      letterSpacing: '.05em',
      color: 'var(--text-subtle)',
      fontWeight: 700
    }
  }, "Description"), /*#__PURE__*/React.createElement("th", {
    style: {
      textAlign: 'right',
      fontSize: 11,
      textTransform: 'uppercase',
      letterSpacing: '.05em',
      color: 'var(--text-subtle)',
      fontWeight: 700
    }
  }, "Amount"))), /*#__PURE__*/React.createElement("tbody", null, inv.items.map((it, i) => /*#__PURE__*/React.createElement("tr", {
    key: i,
    style: {
      borderTop: '1px solid var(--border-subtle)'
    }
  }, /*#__PURE__*/React.createElement("td", {
    style: {
      padding: '12px 0',
      fontFamily: 'var(--font-mono)',
      fontSize: 13,
      color: 'var(--text-muted)'
    }
  }, it.code), /*#__PURE__*/React.createElement("td", {
    style: {
      fontWeight: 500,
      color: 'var(--text-strong)'
    }
  }, it.desc), /*#__PURE__*/React.createElement("td", {
    style: {
      textAlign: 'right',
      fontFamily: 'var(--font-mono)',
      fontWeight: 500
    }
  }, money(it.amount))))))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '14px 22px',
      borderTop: '1px solid var(--border-subtle)',
      background: 'var(--surface-app)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      fontSize: 13.5,
      padding: '4px 0',
      color: 'var(--text-muted)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 7
    }
  }, /*#__PURE__*/React.createElement(IPay, {
    method: "medicalaid"
  }), " covered by Discovery"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)'
    }
  }, money(inv.aidCovered))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      fontSize: 13.5,
      padding: '4px 0',
      color: 'var(--text-muted)'
    }
  }, /*#__PURE__*/React.createElement("span", null, "Patient portion"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)'
    }
  }, money(inv.patientPortion))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'baseline',
      paddingTop: 10,
      marginTop: 6,
      borderTop: '1px solid var(--border-default)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 700,
      fontSize: 15,
      color: 'var(--text-strong)'
    }
  }, "Total"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontWeight: 700,
      fontSize: 20,
      color: 'var(--text-strong)'
    }
  }, money(inv.total))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(IAlert, {
    tone: "warning",
    title: "Card machine offline",
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: "zap",
      size: 17
    })
  }, "Load-shedding until 20:30. We've suggested ", /*#__PURE__*/React.createElement("b", null, "Cash"), " or ", /*#__PURE__*/React.createElement("b", null, "EFT"), " \u2014 the digital receipt will send when connectivity returns."), /*#__PURE__*/React.createElement(ICard, null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 15,
      fontWeight: 700,
      marginBottom: 12
    }
  }, "Take payment \xB7 ", money(inv.patientPortion)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 8,
      marginBottom: 16
    }
  }, methods.map(m => {
    const on = method === m.id;
    const dim = m.id === 'card';
    return /*#__PURE__*/React.createElement("button", {
      key: m.id,
      onClick: () => setMethod(m.id),
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        height: 44,
        padding: '0 12px',
        borderRadius: 'var(--radius-md)',
        border: `1.5px solid ${on ? 'var(--brand)' : 'var(--border-default)'}`,
        background: on ? 'var(--brand-soft)' : 'var(--surface-card)',
        color: on ? 'var(--brand-soft-text)' : 'var(--text-body)',
        fontWeight: 600,
        fontSize: 13.5,
        cursor: 'pointer',
        opacity: dim ? 0.5 : 1,
        position: 'relative'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: m.icon,
      size: 16
    }), " ", m.label, dim && /*#__PURE__*/React.createElement("span", {
      style: {
        position: 'absolute',
        right: 8,
        fontSize: 10,
        color: 'var(--amber-600)',
        fontWeight: 700
      }
    }, "down"));
  })), /*#__PURE__*/React.createElement(IBtn, {
    variant: "accent",
    block: true,
    size: "lg",
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: "check",
      size: 18
    })
  }, "Confirm payment"), /*#__PURE__*/React.createElement("button", {
    style: {
      width: '100%',
      marginTop: 10,
      height: 40,
      border: 'none',
      background: 'transparent',
      color: 'var(--whatsapp-text)',
      fontWeight: 600,
      fontSize: 13.5,
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 7
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "whatsapp",
    size: 16
  }), " Send receipt on WhatsApp"))));
}
window.Payment = Payment;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/dentist/Payment.jsx", error: String((e && e.message) || e) }); }

// ui_kits/dentist/Reports.jsx
try { (() => {
/* Dentist kit — Reports & Analytics screen. */
const {
  Card: RCard,
  StatCard: RStat,
  Button: RBtn
} = window.SoloCareDesignSystem_9d440b;
function Reports() {
  const r = window.DENTIST_DATA.reports;
  const max = Math.max(...r.revenue);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 24,
      display: 'flex',
      flexDirection: 'column',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6
    }
  }, ['This week', 'Month', 'Quarter', 'Year'].map((v, i) => /*#__PURE__*/React.createElement("button", {
    key: v,
    style: {
      height: 36,
      padding: '0 14px',
      borderRadius: 'var(--radius-md)',
      border: '1px solid var(--border-subtle)',
      background: i === 0 ? 'var(--brand-soft)' : 'var(--surface-card)',
      color: i === 0 ? 'var(--brand-soft-text)' : 'var(--text-muted)',
      fontWeight: 600,
      fontSize: 13.5,
      cursor: 'pointer'
    }
  }, v))), /*#__PURE__*/React.createElement(RBtn, {
    variant: "secondary",
    size: "md",
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: "download",
      size: 15
    }),
    style: {
      marginLeft: 'auto'
    }
  }, "Export PDF")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,1fr)',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(RStat, {
    label: "Revenue this week",
    value: "R 172k",
    delta: "+9%",
    deltaTone: "success",
    accent: "sage",
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: "wallet",
      size: 18
    })
  }), /*#__PURE__*/React.createElement(RStat, {
    label: "Chair utilisation",
    value: "82%",
    delta: "+4%",
    deltaTone: "success",
    accent: "clay",
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: "clock",
      size: 18
    })
  }), /*#__PURE__*/React.createElement(RStat, {
    label: "No-show rate",
    value: "6.4%",
    delta: "-1.2%",
    deltaTone: "success",
    accent: "blue",
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: "chart",
      size: 18
    })
  }), /*#__PURE__*/React.createElement(RStat, {
    label: "Recall conversion",
    value: "61%",
    delta: "+7%",
    deltaTone: "success",
    accent: "amber",
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: "refresh",
      size: 18
    })
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.6fr 1fr',
      gap: 20,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement(RCard, null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 15,
      fontWeight: 700,
      marginBottom: 4
    }
  }, "Revenue by day"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: 'var(--text-subtle)',
      marginBottom: 20
    }
  }, "Thousands of Rand"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      gap: 18,
      height: 180,
      paddingBottom: 24,
      position: 'relative'
    }
  }, r.revenue.map((v, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 8,
      height: '100%',
      justifyContent: 'flex-end'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 11.5,
      color: 'var(--text-muted)',
      fontWeight: 500
    }
  }, v), /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      maxWidth: 46,
      height: `${v / max * 100}%`,
      background: i === 5 ? 'var(--brand)' : 'var(--clay-200)',
      borderRadius: '6px 6px 0 0',
      transition: 'height .3s'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      bottom: 0,
      fontSize: 11.5,
      color: 'var(--text-subtle)',
      fontWeight: 600
    }
  }, r.days[i]))))), /*#__PURE__*/React.createElement(RCard, null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 15,
      fontWeight: 700,
      marginBottom: 16
    }
  }, "Revenue by payment method"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      height: 14,
      borderRadius: 'var(--radius-pill)',
      overflow: 'hidden',
      marginBottom: 18
    }
  }, r.methods.map((m, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      width: `${m.pct}%`,
      background: m.color
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 11
    }
  }, r.methods.map((m, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 11,
      height: 11,
      borderRadius: 3,
      background: m.color,
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13.5,
      color: 'var(--text-body)',
      flex: 1
    }
  }, m.label), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 13.5,
      fontWeight: 500,
      color: 'var(--text-strong)'
    }
  }, m.pct, "%")))))));
}
window.Reports = Reports;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/dentist/Reports.jsx", error: String((e && e.message) || e) }); }

// ui_kits/dentist/data.jsx
try { (() => {
/* Mock data for the SoloCare Dentist Practice Management kit. */
window.DENTIST_DATA = {
  practice: {
    name: 'Bright Smile Dental',
    branch: 'Sandton, Johannesburg'
  },
  user: {
    name: 'Lindiwe Khumalo',
    role: 'Receptionist'
  },
  kpis: [{
    label: "Today's appointments",
    value: '24',
    delta: '+3',
    deltaTone: 'success',
    icon: 'calendar',
    accent: 'clay',
    sub: '6 walk-ins'
  }, {
    label: 'Revenue today',
    value: 'R 31 480',
    delta: '+12%',
    deltaTone: 'success',
    icon: 'wallet',
    accent: 'sage',
    sub: 'Cash R8.2k · Aid R19k'
  }, {
    label: 'Outstanding claims',
    value: 'R 47 220',
    delta: '8 claims',
    deltaTone: 'neutral',
    icon: 'shield',
    accent: 'amber',
    sub: '3 short-paid'
  }, {
    label: 'No-show rate',
    value: '6.4%',
    delta: '-1.2%',
    deltaTone: 'success',
    icon: 'chart',
    accent: 'blue',
    sub: 'this month'
  }],
  queue: [{
    id: 1,
    name: 'Thabo Nene',
    service: 'Cleaning & polish',
    time: '09:00',
    status: 'inchair',
    pay: 'medicalaid',
    practitioner: 'Dr Reddy',
    initials: 'TN'
  }, {
    id: 2,
    name: 'Anika Pretorius',
    service: 'Filling',
    time: '09:30',
    status: 'arrived',
    pay: 'cash',
    practitioner: 'Dr Reddy',
    initials: 'AP'
  }, {
    id: 3,
    name: 'Sipho Dlamini',
    service: 'Emergency — pain',
    time: 'Walk-in',
    status: 'walkin',
    pay: 'cash',
    practitioner: 'Dr Naidoo',
    initials: 'SD'
  }, {
    id: 4,
    name: 'Megan Botha',
    service: 'Check-up',
    time: '10:00',
    status: 'confirmed',
    pay: 'medicalaid',
    practitioner: 'Dr Reddy',
    initials: 'MB'
  }, {
    id: 5,
    name: 'Yusuf Patel',
    service: 'Root canal (cont.)',
    time: '10:30',
    status: 'confirmed',
    pay: 'medicalaid',
    practitioner: 'Dr Naidoo',
    initials: 'YP'
  }],
  diary: [{
    time: '09:00',
    cols: [{
      name: 'Thabo Nene',
      service: 'Cleaning & polish',
      status: 'inchair',
      pay: 'medicalaid',
      span: 1
    }, {
      name: 'Karabo M.',
      service: 'Consult',
      status: 'confirmed',
      pay: 'cash',
      span: 1
    }]
  }, {
    time: '09:30',
    cols: [{
      name: 'Anika Pretorius',
      service: 'Filling',
      status: 'arrived',
      pay: 'cash',
      span: 2
    }, null]
  }, {
    time: '10:00',
    cols: [{
      name: 'Megan Botha',
      service: 'Check-up',
      status: 'confirmed',
      pay: 'medicalaid',
      span: 1
    }, {
      name: 'Sipho Dlamini',
      service: 'Emergency',
      status: 'walkin',
      pay: 'cash',
      span: 1
    }]
  }, {
    time: '10:30',
    cols: [null, {
      name: 'Yusuf Patel',
      service: 'Root canal',
      status: 'confirmed',
      pay: 'medicalaid',
      span: 2
    }]
  }, {
    time: '11:00',
    cols: [{
      name: 'Available',
      service: '',
      status: 'free',
      pay: '',
      span: 1
    }, null]
  }, {
    time: '11:30',
    cols: [{
      name: 'Naledi K.',
      service: 'Whitening',
      status: 'confirmed',
      pay: 'cash',
      span: 1
    }, {
      name: 'Available',
      service: '',
      status: 'free',
      pay: '',
      span: 1
    }]
  }],
  practitioners: ['Dr Reddy', 'Dr Naidoo'],
  patient: {
    name: 'Thabo Nene',
    id: '8806125012083',
    dob: '12 Jun 1988',
    age: 38,
    cell: '082 555 1234',
    email: 'thabo.nene@gmail.com',
    address: '14 Rivonia Rd, Sandton',
    scheme: 'Discovery Health',
    plan: 'Classic Comprehensive',
    memberNo: '1180 5523 01',
    balance: 'R 640.00',
    consent: '14 Mar 2026',
    allergies: 'Penicillin',
    nextOfKin: 'Nomsa Nene · 083 555 9988',
    history: [{
      date: '14 Mar 2026',
      service: 'Cleaning & polish',
      dr: 'Dr Reddy',
      amount: 'R 850',
      pay: 'medicalaid'
    }, {
      date: '02 Dec 2025',
      service: 'Filling (2 surfaces)',
      dr: 'Dr Reddy',
      amount: 'R 1 320',
      pay: 'medicalaid'
    }, {
      date: '18 Jun 2025',
      service: 'Check-up & x-ray',
      dr: 'Dr Naidoo',
      amount: 'R 620',
      pay: 'cash'
    }]
  },
  invoice: {
    number: 'INV-2026-0413',
    date: 'Today',
    patient: 'Thabo Nene',
    items: [{
      code: '8101',
      desc: 'Consultation',
      qty: 1,
      amount: 480
    }, {
      code: '8155',
      desc: 'Scale & polish',
      qty: 1,
      amount: 620
    }, {
      code: '8201',
      desc: 'Fluoride treatment',
      qty: 1,
      amount: 280
    }],
    aidCovered: 740,
    patientPortion: 640,
    total: 1380
  },
  messages: [{
    name: 'Megan Botha',
    preview: 'Hi, can I move my check-up to Thursday?',
    time: '08:42',
    unread: true,
    initials: 'MB'
  }, {
    name: 'Sipho Dlamini',
    preview: "I'm in a lot of pain, can I come in today?",
    time: '08:10',
    unread: true,
    initials: 'SD'
  }, {
    name: 'Naledi Khoza',
    preview: 'Thank you! See you then 😊',
    time: 'Yest',
    unread: false,
    initials: 'NK'
  }, {
    name: 'Yusuf Patel',
    preview: 'Confirmed for 10:30 ✓',
    time: 'Yest',
    unread: false,
    initials: 'YP'
  }],
  thread: [{
    from: 'them',
    text: 'Hi, can I move my check-up to Thursday?',
    time: '08:42'
  }, {
    from: 'us',
    text: 'Morning Megan! 👋 Sure — we have Thursday 14 March at 11:00 or 15:30. Which suits?',
    time: '08:50'
  }, {
    from: 'them',
    text: '11:00 please',
    time: '08:51'
  }, {
    from: 'us',
    text: "Lovely, you're booked for Thu 14 March, 11:00 with Dr Reddy. We'll send a reminder the day before. 🦷",
    time: '08:52'
  }],
  reports: {
    revenue: [18, 24, 21, 29, 26, 31, 23],
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    methods: [{
      label: 'Medical aid',
      pct: 58,
      color: 'var(--pay-medical-aid)'
    }, {
      label: 'Cash',
      pct: 22,
      color: 'var(--pay-cash)'
    }, {
      label: 'Card',
      pct: 14,
      color: 'var(--pay-card)'
    }, {
      label: 'EFT',
      pct: 6,
      color: 'var(--pay-eft)'
    }]
  }
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/dentist/data.jsx", error: String((e && e.message) || e) }); }

// ui_kits/dentist/shell.jsx
try { (() => {
/* Dentist kit — app shell: Sidebar + Topbar. */
const {
  NavItem,
  Badge,
  Avatar
} = window.SoloCareDesignSystem_9d440b;
function Sidebar({
  active,
  onNav
}) {
  const items = [{
    id: 'dashboard',
    label: 'Dashboard',
    icon: 'dashboard'
  }, {
    id: 'diary',
    label: 'Appointments',
    icon: 'calendar',
    count: 24
  }, {
    id: 'patients',
    label: 'Patients',
    icon: 'users'
  }, {
    id: 'payments',
    label: 'Payments & Claims',
    icon: 'wallet',
    count: 8
  }, {
    id: 'messages',
    label: 'Messages',
    icon: 'whatsapp',
    count: 2
  }, {
    id: 'reports',
    label: 'Reports',
    icon: 'chart'
  }];
  return /*#__PURE__*/React.createElement("aside", {
    style: {
      width: 256,
      flexShrink: 0,
      background: 'var(--surface-card)',
      borderRight: '1px solid var(--border-subtle)',
      display: 'flex',
      flexDirection: 'column',
      height: '100%'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '20px 18px 14px',
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-mark.svg",
    alt: "",
    style: {
      width: 34,
      height: 34,
      borderRadius: 9
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      lineHeight: 1.15
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      fontSize: 16,
      color: 'var(--text-strong)'
    }
  }, "SoloCare"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: 'var(--text-subtle)'
    }
  }, "Practice"))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '6px 12px',
      display: 'flex',
      flexDirection: 'column',
      gap: 2,
      flex: 1
    }
  }, items.map(it => /*#__PURE__*/React.createElement(NavItem, {
    key: it.id,
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: it.icon,
      size: 19
    }),
    label: it.label,
    active: active === it.id,
    count: it.count,
    onClick: () => onNav(it.id)
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '6px 12px 12px',
      borderTop: '1px solid var(--border-subtle)'
    }
  }, /*#__PURE__*/React.createElement(NavItem, {
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: "settings",
      size: 19
    }),
    label: "Settings",
    active: active === 'settings',
    onClick: () => onNav('settings')
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '10px 12px',
      marginTop: 4
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: window.DENTIST_DATA.user.name,
    size: 34
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      lineHeight: 1.2,
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13.5,
      fontWeight: 600,
      color: 'var(--text-strong)',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, window.DENTIST_DATA.user.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: 'var(--text-subtle)'
    }
  }, window.DENTIST_DATA.user.role)), /*#__PURE__*/React.createElement(Icon, {
    name: "logout",
    size: 17,
    color: "var(--text-subtle)"
  }))));
}
function Topbar({
  title,
  subtitle,
  onSearch,
  children
}) {
  return /*#__PURE__*/React.createElement("header", {
    style: {
      height: 64,
      flexShrink: 0,
      borderBottom: '1px solid var(--border-subtle)',
      background: 'var(--surface-card)',
      display: 'flex',
      alignItems: 'center',
      gap: 16,
      padding: '0 24px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 20,
      fontWeight: 700,
      color: 'var(--text-strong)',
      margin: 0
    }
  }, title), subtitle && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: 'var(--text-subtle)'
    }
  }, subtitle)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      height: 40,
      padding: '0 12px',
      background: 'var(--surface-app)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-md)',
      width: 280
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "search",
    size: 17,
    color: "var(--text-subtle)"
  }), /*#__PURE__*/React.createElement("input", {
    placeholder: "Search patients, invoices\u2026",
    style: {
      border: 'none',
      background: 'transparent',
      outline: 'none',
      fontFamily: 'var(--font-sans)',
      fontSize: 14,
      color: 'var(--text-body)',
      flex: 1
    }
  })), /*#__PURE__*/React.createElement("button", {
    style: {
      position: 'relative',
      width: 40,
      height: 40,
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-md)',
      background: 'var(--surface-card)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "bell",
    size: 18,
    color: "var(--text-muted)"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 8,
      right: 9,
      width: 7,
      height: 7,
      borderRadius: '50%',
      background: 'var(--brand)',
      border: '1.5px solid var(--surface-card)'
    }
  })), children);
}
function LoadSheddingBar() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '9px 24px',
      background: 'var(--amber-50)',
      borderBottom: '1px solid var(--amber-100)',
      fontSize: 13
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "zap",
    size: 16,
    color: "var(--amber-600)",
    fill: true
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--amber-700)',
      fontWeight: 600
    }
  }, "Stage 4 load-shedding 18:00\u201320:30 today."), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--amber-700)',
      opacity: 0.85
    }
  }, "Card machine may go offline \u2014 cash & EFT still work. Bookings save on this device and sync when power returns."), /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 'auto',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      color: 'var(--sage-600)',
      fontWeight: 600
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "refresh",
    size: 14,
    color: "var(--sage-500)"
  }), " All synced"));
}
window.Sidebar = Sidebar;
window.Topbar = Topbar;
window.LoadSheddingBar = LoadSheddingBar;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/dentist/shell.jsx", error: String((e && e.message) || e) }); }

// ui_kits/practitioner/CustomerBooking.jsx
try { (() => {
/* Practitioner kit — customer booking page (mobile web, no app). Multi-step. */
const {
  Button: CB,
  Input: CI,
  Checkbox: CCh,
  PaymentTag: CP,
  Badge: CBadge
} = window.SoloCareDesignSystem_9d440b;
function CustomerBooking() {
  const d = window.PRAC_DATA;
  const [step, setStep] = React.useState(0);
  const [service, setService] = React.useState(0);
  const hero = /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'linear-gradient(160deg, var(--clay-500), var(--clay-600))',
      padding: '20px 18px 22px',
      color: '#fff'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 52,
      height: 52,
      borderRadius: 15,
      background: 'rgba(255,255,255,.18)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "home",
    size: 26,
    color: "#fff"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 21,
      fontWeight: 800
    }
  }, d.outlet.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      opacity: 0.9
    }
  }, d.outlet.type, " \xB7 ", d.outlet.area))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      height: 28,
      padding: '0 11px',
      background: 'rgba(255,255,255,.16)',
      borderRadius: 'var(--radius-pill)',
      fontSize: 12.5,
      fontWeight: 600
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 7,
      height: 7,
      borderRadius: '50%',
      background: '#7CF0A8'
    }
  }), " Open now"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      height: 28,
      padding: '0 11px',
      background: 'rgba(255,255,255,.16)',
      borderRadius: 'var(--radius-pill)',
      fontSize: 12.5,
      fontWeight: 600
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "clock",
    size: 13,
    color: "#fff"
  }), " ~25 min wait")));
  const stepper = /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 5,
      padding: '12px 18px 0'
    }
  }, [0, 1, 2, 3].map(i => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      flex: 1,
      height: 4,
      borderRadius: 2,
      background: i <= step ? 'var(--brand)' : 'var(--sand-200)'
    }
  })));
  let body;
  if (step === 0) {
    body = /*#__PURE__*/React.createElement("div", {
      style: {
        padding: 18
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--font-display)',
        fontSize: 18,
        fontWeight: 700,
        marginBottom: 4
      }
    }, "Choose a service"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13,
        color: 'var(--text-muted)',
        marginBottom: 14
      }
    }, "Prices shown up front \u2014 no surprises."), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 10
      }
    }, d.services.map((s, i) => {
      const on = service === i;
      return /*#__PURE__*/React.createElement("button", {
        key: i,
        onClick: () => setService(i),
        style: {
          textAlign: 'left',
          padding: '13px 15px',
          borderRadius: 'var(--radius-lg)',
          border: `1.5px solid ${on ? 'var(--brand)' : 'var(--border-subtle)'}`,
          background: on ? 'var(--clay-50)' : 'var(--surface-card)',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: 12
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          width: 24,
          height: 24,
          borderRadius: '50%',
          border: `2px solid ${on ? 'var(--brand)' : 'var(--border-strong)'}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0
        }
      }, on && /*#__PURE__*/React.createElement("span", {
        style: {
          width: 12,
          height: 12,
          borderRadius: '50%',
          background: 'var(--brand)'
        }
      })), /*#__PURE__*/React.createElement("div", {
        style: {
          flex: 1
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 14.5,
          fontWeight: 700,
          color: 'var(--text-strong)'
        }
      }, s.name), /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 12.5,
          color: 'var(--text-muted)'
        }
      }, s.dur)), /*#__PURE__*/React.createElement("span", {
        style: {
          fontFamily: 'var(--font-mono)',
          fontSize: 15,
          fontWeight: 600,
          color: 'var(--clay-700)'
        }
      }, s.price));
    })));
  } else if (step === 1) {
    body = /*#__PURE__*/React.createElement("div", {
      style: {
        padding: 18
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--font-display)',
        fontSize: 18,
        fontWeight: 700,
        marginBottom: 14
      }
    }, "When suits you?"), /*#__PURE__*/React.createElement("button", {
      onClick: () => setStep(2),
      style: {
        width: '100%',
        textAlign: 'left',
        padding: 15,
        borderRadius: 'var(--radius-lg)',
        border: '1.5px solid var(--sage-300)',
        background: 'var(--sage-50)',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        marginBottom: 16
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 40,
        height: 40,
        borderRadius: 11,
        background: 'var(--sage-500)',
        color: '#fff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "zap",
      size: 20,
      fill: true
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 14.5,
        fontWeight: 700,
        color: 'var(--sage-800)'
      }
    }, "Join the queue now"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12.5,
        color: 'var(--sage-700)'
      }
    }, "~25 min wait \xB7 you'll be #4")), /*#__PURE__*/React.createElement(Icon, {
      name: "chevronRight",
      size: 18,
      color: "var(--sage-600)"
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13,
        fontWeight: 700,
        color: 'var(--text-muted)',
        marginBottom: 10
      }
    }, "Or book a time today"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr 1fr',
        gap: 8
      }
    }, ['11:30', '12:15', '14:00', '14:45', '15:30', '16:15'].map((t, i) => /*#__PURE__*/React.createElement("button", {
      key: t,
      onClick: () => setStep(2),
      style: {
        height: 44,
        borderRadius: 'var(--radius-md)',
        border: '1.5px solid var(--border-default)',
        background: 'var(--surface-card)',
        fontFamily: 'var(--font-mono)',
        fontSize: 14,
        fontWeight: 500,
        color: i === 1 ? 'var(--text-subtle)' : 'var(--text-strong)',
        cursor: i === 1 ? 'not-allowed' : 'pointer',
        opacity: i === 1 ? 0.4 : 1,
        textDecoration: i === 1 ? 'line-through' : 'none'
      }
    }, t))));
  } else if (step === 2) {
    body = /*#__PURE__*/React.createElement("div", {
      style: {
        padding: 18
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--font-display)',
        fontSize: 18,
        fontWeight: 700,
        marginBottom: 4
      }
    }, "Your details"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 7,
        padding: '7px 11px',
        background: 'var(--sage-50)',
        borderRadius: 'var(--radius-md)',
        fontSize: 12.5,
        color: 'var(--sage-700)',
        marginBottom: 16,
        marginTop: 6
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "check",
      size: 14,
      color: "var(--sage-600)"
    }), " Welcome back! Is this still you \u2014 072 411\u2026?"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 14
      }
    }, /*#__PURE__*/React.createElement(CI, {
      label: "Your name",
      defaultValue: "Bongani Mahlangu"
    }), /*#__PURE__*/React.createElement(CI, {
      label: "Cellphone",
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "phone",
        size: 15
      }),
      defaultValue: "072 411 8890",
      hint: "We'll confirm on WhatsApp"
    }), /*#__PURE__*/React.createElement(CCh, {
      label: "I agree to Nomvula's Wellness storing my details to manage my booking (POPIA).",
      defaultChecked: true
    })));
  } else {
    body = /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '32px 18px',
        textAlign: 'center'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 72,
        height: 72,
        borderRadius: '50%',
        background: 'var(--sage-50)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '0 auto 16px'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "check",
      size: 38,
      color: "var(--sage-500)"
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--font-display)',
        fontSize: 22,
        fontWeight: 800,
        color: 'var(--text-strong)'
      }
    }, "You're in the queue!"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 14,
        color: 'var(--text-muted)',
        marginTop: 6,
        maxWidth: 260,
        marginLeft: 'auto',
        marginRight: 'auto'
      }
    }, d.services[service].name, " at ", d.outlet.name, "."), /*#__PURE__*/React.createElement("div", {
      style: {
        background: 'var(--surface-card)',
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-lg)',
        padding: 18,
        margin: '20px 0',
        boxShadow: 'var(--shadow-sm)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12.5,
        color: 'var(--text-subtle)',
        fontWeight: 600,
        textTransform: 'uppercase',
        letterSpacing: '.05em'
      }
    }, "Your position"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontSize: 44,
        fontWeight: 500,
        color: 'var(--clay-600)',
        lineHeight: 1.1
      }
    }, "#4"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13,
        color: 'var(--text-muted)'
      }
    }, "~25 min \xB7 we'll WhatsApp you when you're next")), /*#__PURE__*/React.createElement(CB, {
      block: true,
      size: "lg",
      variant: "whatsapp",
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "whatsapp",
        size: 18
      })
    }, "Open WhatsApp chat"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 10,
        marginTop: 10
      }
    }, /*#__PURE__*/React.createElement(CB, {
      block: true,
      size: "md",
      variant: "secondary",
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "mapPin",
        size: 15
      })
    }, "Directions"), /*#__PURE__*/React.createElement(CB, {
      block: true,
      size: "md",
      variant: "secondary",
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "x",
        size: 15
      })
    }, "Cancel")));
  }
  const labels = ['Continue', 'Pick a time', 'Confirm booking', ''];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      height: '100%'
    }
  }, hero, step < 3 && stepper, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflowY: 'auto'
    }
  }, body), step < 3 && step !== 1 && /*#__PURE__*/React.createElement("div", {
    style: {
      flexShrink: 0,
      padding: 16,
      borderTop: '1px solid var(--border-subtle)',
      background: 'var(--surface-card)'
    }
  }, /*#__PURE__*/React.createElement(CB, {
    block: true,
    size: "lg",
    onClick: () => setStep(step + 1)
  }, labels[step])));
}
window.CustomerBooking = CustomerBooking;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/practitioner/CustomerBooking.jsx", error: String((e && e.message) || e) }); }

// ui_kits/practitioner/OwnerScreens.jsx
try { (() => {
/* Practitioner kit — owner app screens (mobile): Today/Queue, Customers, Money, Charge. */
const {
  Card: OC,
  Button: OB,
  Avatar: OAv,
  StatusPill: OS,
  PaymentTag: OP,
  Switch: OSw,
  Badge: OBadge
} = window.SoloCareDesignSystem_9d440b;
function header(title, sub) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '14px 18px 10px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 24,
      fontWeight: 800,
      color: 'var(--text-strong)',
      letterSpacing: '-0.02em'
    }
  }, title), sub && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: 'var(--text-muted)'
    }
  }, sub));
}
function OwnerToday({
  onCharge,
  accepting,
  setAccepting
}) {
  const d = window.PRAC_DATA;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      paddingBottom: 16
    }
  }, header('Today', 'Monday, 16 June · 7 served'), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 16px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '13px 15px',
      background: accepting ? 'var(--sage-50)' : 'var(--sand-100)',
      border: `1px solid ${accepting ? 'var(--sage-200)' : 'var(--border-subtle)'}`,
      borderRadius: 'var(--radius-lg)',
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 38,
      height: 38,
      borderRadius: 10,
      background: accepting ? 'var(--sage-500)' : 'var(--sand-400)',
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: accepting ? 'check' : 'clock',
    size: 20
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14.5,
      fontWeight: 700,
      color: 'var(--text-strong)'
    }
  }, accepting ? 'Open · accepting walk-ins' : 'Walk-ins paused'), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--text-muted)'
    }
  }, "Shown live on your booking page")), /*#__PURE__*/React.createElement(OSw, {
    checked: accepting,
    onChange: setAccepting
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      margin: '4px 2px 8px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: 'var(--text-muted)',
      textTransform: 'uppercase',
      letterSpacing: '.05em'
    }
  }, "In the queue"), /*#__PURE__*/React.createElement(OBadge, {
    tone: "brand"
  }, d.queue.length)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, d.queue.map((q, i) => /*#__PURE__*/React.createElement(OC, {
    key: q.id,
    pad: false,
    style: {
      padding: 13
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(OAv, {
    name: q.name,
    size: 42
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 7
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 15,
      fontWeight: 700,
      color: 'var(--text-strong)'
    }
  }, q.name), q.via === 'walkin' ? /*#__PURE__*/React.createElement(OS, {
    status: "walkin"
  }) : /*#__PURE__*/React.createElement(OS, {
    status: q.status
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: 'var(--text-muted)'
    }
  }, q.service, " \xB7 ~", q.est))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginTop: 11
    }
  }, i === 0 ? /*#__PURE__*/React.createElement(OB, {
    size: "sm",
    block: true,
    variant: "accent",
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: "check",
      size: 15
    }),
    onClick: onCharge
  }, "Done \xB7 charge") : /*#__PURE__*/React.createElement(OB, {
    size: "sm",
    block: true,
    variant: "secondary"
  }, "Start next"), /*#__PURE__*/React.createElement("button", {
    style: {
      width: 38,
      height: 34,
      borderRadius: 'var(--radius-md)',
      border: '1px solid var(--border-default)',
      background: 'var(--surface-card)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "whatsapp",
    size: 16,
    color: "var(--whatsapp)"
  })))))), /*#__PURE__*/React.createElement("button", {
    style: {
      width: '100%',
      marginTop: 12,
      height: 48,
      borderRadius: 'var(--radius-md)',
      border: '1.5px dashed var(--clay-300)',
      background: 'var(--clay-50)',
      color: 'var(--clay-700)',
      fontWeight: 700,
      fontSize: 14,
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 18
  }), " Add walk-in"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: 'var(--text-muted)',
      textTransform: 'uppercase',
      letterSpacing: '.05em',
      margin: '20px 2px 8px'
    }
  }, "Booked later"), /*#__PURE__*/React.createElement(OC, {
    pad: false
  }, d.upcoming.map((u, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '11px 14px',
      borderBottom: i < d.upcoming.length - 1 ? '1px solid var(--border-subtle)' : 'none'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 13,
      color: 'var(--text-muted)',
      width: 44
    }
  }, u.time), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--text-strong)'
    }
  }, u.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--text-muted)'
    }
  }, u.service)), /*#__PURE__*/React.createElement(OP, {
    method: u.pay
  }))))));
}
function OwnerCustomers() {
  const d = window.PRAC_DATA;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      paddingBottom: 16
    }
  }, header('Customers', `${d.customers.length} regulars`), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 16px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      height: 44,
      padding: '0 14px',
      background: 'var(--surface-card)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-pill)',
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "search",
    size: 17,
    color: "var(--text-subtle)"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      color: 'var(--text-subtle)'
    }
  }, "Search by name or cell\u2026")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, d.customers.map((c, i) => /*#__PURE__*/React.createElement(OC, {
    key: i,
    pad: false,
    style: {
      padding: 13
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(OAv, {
    name: c.name,
    size: 44
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      fontWeight: 700,
      color: 'var(--text-strong)'
    }
  }, c.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: 'var(--text-muted)'
    }
  }, c.cell)), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'right'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--text-strong)'
    }
  }, c.spend), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: 'var(--text-subtle)'
    }
  }, c.visits, " visits"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginTop: 11
    }
  }, /*#__PURE__*/React.createElement(OB, {
    size: "sm",
    block: true,
    variant: "secondary",
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: "calendar",
      size: 14
    })
  }, "Rebook"), /*#__PURE__*/React.createElement(OB, {
    size: "sm",
    block: true,
    variant: "whatsapp",
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: "whatsapp",
      size: 14
    })
  }, "Message")))))));
}
function OwnerMoney() {
  const m = window.PRAC_DATA.money;
  const max = Math.max(...m.week);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      paddingBottom: 16
    }
  }, header('Money', "Today's takings"), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 16px'
    }
  }, /*#__PURE__*/React.createElement(OC, {
    style: {
      background: 'var(--sand-900)',
      border: 'none',
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: 'var(--sand-300)',
      fontWeight: 600
    }
  }, "Collected today"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 36,
      fontWeight: 500,
      color: '#fff',
      margin: '4px 0 2px'
    }
  }, m.today), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: 'var(--sand-400)'
    }
  }, m.count, " payments \xB7 all reconciled")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      marginBottom: 18
    }
  }, m.methods.map((mm, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 11,
      height: 11,
      borderRadius: 3,
      background: mm.color,
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      fontSize: 14,
      color: 'var(--text-body)'
    }
  }, mm.label), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--text-strong)'
    }
  }, mm.amount)))), /*#__PURE__*/React.createElement(OC, null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: 'var(--text-muted)',
      marginBottom: 14
    }
  }, "This week (R thousands)"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      gap: 9,
      height: 110
    }
  }, m.week.map((v, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 6,
      height: '100%',
      justifyContent: 'flex-end'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      height: `${max ? v / max * 100 : 0}%`,
      minHeight: v ? 4 : 0,
      background: i === 5 ? 'var(--brand)' : 'var(--clay-200)',
      borderRadius: '5px 5px 0 0'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: 'var(--text-subtle)',
      fontWeight: 600
    }
  }, m.days[i])))))));
}
function OwnerCharge({
  onClose
}) {
  const [method, setMethod] = React.useState('cash');
  const methods = [{
    id: 'cash',
    label: 'Cash'
  }, {
    id: 'card',
    label: 'Card'
  }, {
    id: 'eft',
    label: 'EFT'
  }, {
    id: 'snapscan',
    label: 'SnapScan'
  }];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      height: '100%'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '12px 16px',
      borderBottom: '1px solid var(--border-subtle)'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    style: {
      width: 36,
      height: 36,
      borderRadius: 'var(--radius-md)',
      border: 'none',
      background: 'var(--surface-hover)',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "x",
    size: 18,
    color: "var(--text-muted)"
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 17,
      fontWeight: 700
    }
  }, "Charge Bongani M.")), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflowY: 'auto',
      padding: 16
    }
  }, /*#__PURE__*/React.createElement(OC, {
    style: {
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14.5,
      fontWeight: 700,
      color: 'var(--text-strong)'
    }
  }, "Deep-tissue massage"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: 'var(--text-muted)'
    }
  }, "45 min")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 26,
      fontWeight: 500,
      color: 'var(--text-strong)'
    }
  }, "R 350"))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: 'var(--text-muted)',
      marginBottom: 10
    }
  }, "Payment method"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 9,
      marginBottom: 16
    }
  }, methods.map(m => {
    const on = method === m.id;
    return /*#__PURE__*/React.createElement("button", {
      key: m.id,
      onClick: () => setMethod(m.id),
      style: {
        height: 52,
        borderRadius: 'var(--radius-md)',
        border: `1.5px solid ${on ? 'var(--accent)' : 'var(--border-default)'}`,
        background: on ? 'var(--sage-50)' : 'var(--surface-card)',
        color: on ? 'var(--sage-700)' : 'var(--text-body)',
        fontWeight: 700,
        fontSize: 14.5,
        cursor: 'pointer'
      }
    }, m.label);
  })), method === 'cash' && /*#__PURE__*/React.createElement(OC, {
    style: {
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      fontSize: 13.5,
      padding: '3px 0',
      color: 'var(--text-muted)'
    }
  }, /*#__PURE__*/React.createElement("span", null, "Tendered"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)'
    }
  }, "R 400")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      fontSize: 15,
      fontWeight: 700,
      padding: '3px 0',
      color: 'var(--sage-700)'
    }
  }, /*#__PURE__*/React.createElement("span", null, "Change"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)'
    }
  }, "R 50")))), /*#__PURE__*/React.createElement("div", {
    style: {
      flexShrink: 0,
      padding: 16,
      borderTop: '1px solid var(--border-subtle)',
      display: 'flex',
      flexDirection: 'column',
      gap: 9
    }
  }, /*#__PURE__*/React.createElement(OB, {
    block: true,
    size: "lg",
    variant: "accent",
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: "check",
      size: 18
    })
  }, "Take payment \xB7 R 350"), /*#__PURE__*/React.createElement(OB, {
    block: true,
    size: "md",
    variant: "whatsapp",
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: "whatsapp",
      size: 16
    })
  }, "Send receipt on WhatsApp")));
}
window.OwnerToday = OwnerToday;
window.OwnerCustomers = OwnerCustomers;
window.OwnerMoney = OwnerMoney;
window.OwnerCharge = OwnerCharge;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/practitioner/OwnerScreens.jsx", error: String((e && e.message) || e) }); }

// ui_kits/practitioner/Phone.jsx
try { (() => {
/* Practitioner kit — phone frame + bottom tab bar. */
function Phone({
  children,
  label,
  statusDark
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 12
    }
  }, label && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: 'var(--text-muted)',
      fontFamily: 'var(--font-sans)'
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 390,
      height: 800,
      background: '#000',
      borderRadius: 46,
      padding: 11,
      boxShadow: 'var(--shadow-xl)',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      height: '100%',
      background: 'var(--surface-app)',
      borderRadius: 36,
      overflow: 'hidden',
      position: 'relative',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 44,
      flexShrink: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 24px',
      fontSize: 13,
      fontWeight: 700,
      color: statusDark ? '#fff' : 'var(--text-strong)',
      position: 'relative',
      zIndex: 5
    }
  }, /*#__PURE__*/React.createElement("span", null, "09:41"), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: '50%',
      top: 9,
      transform: 'translateX(-50%)',
      width: 110,
      height: 26,
      background: '#000',
      borderRadius: 14
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      gap: 5,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "chart",
    size: 14,
    color: statusDark ? '#fff' : 'var(--text-strong)'
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12
    }
  }, "4G"), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 22,
      height: 11,
      border: `1.5px solid ${statusDark ? '#fff' : 'var(--text-strong)'}`,
      borderRadius: 3,
      display: 'inline-block',
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      inset: 1.5,
      width: '70%',
      background: statusDark ? '#fff' : 'var(--text-strong)',
      borderRadius: 1
    }
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflowY: 'auto',
      minHeight: 0
    }
  }, children))));
}
function TabBar({
  active,
  onNav
}) {
  const tabs = [{
    id: 'today',
    label: 'Today',
    icon: 'home'
  }, {
    id: 'customers',
    label: 'Customers',
    icon: 'users'
  }, {
    id: 'money',
    label: 'Money',
    icon: 'wallet'
  }, {
    id: 'more',
    label: 'More',
    icon: 'more'
  }];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      flexShrink: 0,
      display: 'flex',
      borderTop: '1px solid var(--border-subtle)',
      background: 'var(--surface-card)',
      paddingBottom: 8
    }
  }, tabs.map(t => {
    const on = active === t.id;
    return /*#__PURE__*/React.createElement("button", {
      key: t.id,
      onClick: () => onNav(t.id),
      style: {
        flex: 1,
        border: 'none',
        background: 'transparent',
        padding: '10px 0 6px',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 4,
        color: on ? 'var(--brand)' : 'var(--text-subtle)'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: t.icon,
      size: 22,
      color: on ? 'var(--brand)' : 'var(--text-subtle)',
      fill: false
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10.5,
        fontWeight: on ? 700 : 500
      }
    }, t.label));
  }));
}
window.Phone = Phone;
window.TabBar = TabBar;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/practitioner/Phone.jsx", error: String((e && e.message) || e) }); }

// ui_kits/practitioner/data.jsx
try { (() => {
/* Mock data for the SoloCare Individual Practitioner Outlet kit. */
window.PRAC_DATA = {
  outlet: {
    name: "Nomvula's Wellness",
    type: 'Physio & massage',
    area: 'Soweto, Johannesburg',
    owner: 'Nomvula Sithole'
  },
  queue: [{
    id: 1,
    name: 'Bongani M.',
    service: 'Deep-tissue massage',
    est: '45 min',
    status: 'inchair',
    via: 'walkin'
  }, {
    id: 2,
    name: 'Refilwe D.',
    service: 'Sports physio',
    est: '30 min',
    status: 'arrived',
    via: 'booking'
  }, {
    id: 3,
    name: 'Pieter J.',
    service: 'Back & neck',
    est: '30 min',
    status: 'walkin',
    via: 'walkin'
  }],
  upcoming: [{
    time: '11:30',
    name: 'Zanele K.',
    service: 'Massage',
    pay: 'eft'
  }, {
    time: '12:15',
    name: 'Ahmed S.',
    service: 'Physio assessment',
    pay: 'medicalaid'
  }, {
    time: '14:00',
    name: 'Lerato P.',
    service: 'Massage',
    pay: 'snapscan'
  }],
  services: [{
    name: 'Deep-tissue massage',
    dur: '45 min',
    price: 'R 350'
  }, {
    name: 'Sports physio session',
    dur: '30 min',
    price: 'R 480'
  }, {
    name: 'Back & neck relief',
    dur: '30 min',
    price: 'R 280'
  }, {
    name: 'Physio assessment',
    dur: '45 min',
    price: 'R 550'
  }],
  customers: [{
    name: 'Bongani Mahlangu',
    cell: '072 411 8890',
    visits: 8,
    spend: 'R 2 800',
    last: '2 weeks ago',
    initials: 'BM'
  }, {
    name: 'Refilwe Dlamini',
    cell: '083 220 1145',
    visits: 3,
    spend: 'R 1 440',
    last: 'Today',
    initials: 'RD'
  }, {
    name: 'Zanele Khoza',
    cell: '081 776 5521',
    visits: 12,
    spend: 'R 4 200',
    last: 'Yesterday',
    initials: 'ZK'
  }, {
    name: 'Pieter Jansen',
    cell: '079 330 9087',
    visits: 1,
    spend: 'R 280',
    last: 'Today',
    initials: 'PJ'
  }],
  money: {
    today: 'R 2 410',
    count: 7,
    methods: [{
      label: 'Cash',
      amount: 'R 980',
      pct: 41,
      color: 'var(--pay-cash)'
    }, {
      label: 'SnapScan',
      amount: 'R 700',
      pct: 29,
      color: 'var(--amber-500)'
    }, {
      label: 'EFT',
      amount: 'R 450',
      pct: 19,
      color: 'var(--pay-eft)'
    }, {
      label: 'Card',
      amount: 'R 280',
      pct: 11,
      color: 'var(--pay-card)'
    }],
    week: [1.8, 2.4, 1.9, 2.8, 2.4, 3.6, 0],
    days: ['M', 'T', 'W', 'T', 'F', 'S', 'S']
  }
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/practitioner/data.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.StatCard = __ds_scope.StatCard;

__ds_ns.PaymentTag = __ds_scope.PaymentTag;

__ds_ns.StatusPill = __ds_scope.StatusPill;

__ds_ns.Alert = __ds_scope.Alert;

__ds_ns.EmptyState = __ds_scope.EmptyState;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.NavItem = __ds_scope.NavItem;

__ds_ns.Tabs = __ds_scope.Tabs;

})();
