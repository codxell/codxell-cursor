# codxell-cursor

A highly customizable, smooth, and magnetic cursor component for React/Next.js applications.

## Features

- **Smooth Movement**: Fluid cursor movement with customizable smoothing.
- **Magnetic Effect**: Snaps to interactive elements (buttons, links, etc.) with a satisfying magnetic pull.
- **Dynamic Stretching**: The cursor stretches based on movement speed, adding a dynamic feel.
- **Smart Hover Detection**: Automatically detects hoverable elements using `data-hover` or `data-cursor` attributes.
- **Blend Modes**: Supports "magic" mode (inverted colors) and custom background colors.
- **Zero Dependencies**: Built with standard React hooks and CSS.

## Installation

```bash
npm install codxell-cursor
# or
yarn add codxell-cursor
# or
pnpm add codxell-cursor
```

## Usage

### Basic Usage

Import the `Cursor` component and place it in your root layout or page.

```tsx
import { Cursor } from "codxell-cursor";

export default function App() {
  return (
    <div>
      <Cursor />
      {/* Your app content */}
    </div>
  );
}
```

### Magic Mode (Inverted Colors)

Use the `bg="magic"` prop to create a cursor that inverts the colors behind it.

```tsx
<Cursor bg="magic" />
```

### Custom Styling

You can customize the size, smoothing, and other properties.

```tsx
<Cursor
  size={20}
  smoothing={0.2}
  bg="#ff0000" // Custom color
  className="custom-cursor-class"
/>
```

### Making Elements Interactive

Add `data-hover` to any element you want the cursor to magnetically snap to.

```tsx
<button data-hover>Hover Me</button>
```

You can also specify a custom cursor type (like `pointer`, `grab`, etc.) using `data-cursor`.

```tsx
<div data-hover data-cursor="grab">
  Drag Me
</div>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `size` | `number` | `15` | Base size of the cursor in pixels. |
| `smoothing` | `number` | `0.18` | Movement smoothing factor (0-1). Lower is smoother/slower. |
| `stretchSensitivity` | `number` | `0.5` | How much the cursor stretches when moving fast. |
| `maxStretch` | `number` | `1` | Maximum stretch factor. |
| `verticalSqueeze` | `number` | `0.6` | Vertical squeeze factor during stretch. |
| `magneticSmoothing` | `number` | `0.25` | Smoothing factor for magnetic effect. |
| `magneticBorderRadius` | `string` | `"1rem"` | Border radius when hovering (magnetic mode). |
| `hoverSelector` | `string` | `"[data-hover], [data-cursor]"` | CSS selector for interactive elements. |
| `zIndex` | `number` | `99999` | Z-index of the cursor. |
| `bg` | `string` | `undefined` | Background color or "magic" for inverted effect. |
| `style` | `CSSProperties` | `undefined` | Additional inline styles. |
| `className` | `string` | `undefined` | Additional CSS classes. |

## Example

Here is a full example of how to use `codxell-cursor` in a Next.js page.

```tsx
import { Cursor } from "codxell-cursor";

export default function Home() {
  return (
    <div className="h-screen w-screen flex flex-col items-center justify-center bg-zinc-900 text-white">
      {/* Initialize Cursor */}
      <Cursor size={20} bg="magic" />

      <h1 className="text-4xl font-bold mb-8">Codxell Cursor Demo</h1>

      <div className="flex gap-6">
        {/* Standard Button */}
        <button 
          data-hover 
          className="px-6 py-3 bg-blue-600 rounded-lg font-medium transition-colors hover:bg-blue-700"
        >
          Hover Me
        </button>

        {/* Custom Cursor Type */}
        <div
          data-hover
          data-cursor="grab"
          className="px-6 py-3 bg-zinc-800 rounded-lg border border-zinc-700 flex items-center justify-center"
        >
          Grab This
        </div>
      </div>
    </div>
  );
}
```

## License

MIT
