// import * as React from 'react';
// import { cn } from '@/lib/utils';

// export interface InputProps
//   extends React.InputHTMLAttributes<HTMLInputElement> {
//   icon?: React.ReactNode;
// }

// const Input = React.forwardRef<HTMLInputElement, InputProps>(
//   ({ className, type, icon, ...props }, ref) => {
//     return (
//       <div className="relative w-full">
//         {icon && (
//           <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
//             {icon}
//           </div>
//         )}
//         <input
//           type={type}
//           className={cn(
//             'flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none disabled:cursor-not-allowed',
//             icon ? 'pl-1' : '', // Add left padding if icon exists
//             className
//           )}
//           ref={ref}
//           {...props}
//         />
//       </div>
//     );
//   }
// );

// Input.displayName = 'Input';

// export { Input };

'use client';
import * as React from 'react';
import { cn } from '@/lib/utils';

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  icon?: React.ReactNode;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>((props, ref) => {
  const { className, type, icon, ...rest } = props;
  const hasValueProp = Object.prototype.hasOwnProperty.call(props, 'value');
  const controlledValue =
    hasValueProp && props.value !== undefined ? props.value : '';
    const inputRef = React.useRef<HTMLInputElement | null>(null);

    // Prevent scrolling the input value (e.g., with mouse wheel)
    React.useEffect(() => {
      const el = inputRef.current;
      if (!el) return;

      const preventScroll = (e: WheelEvent) => {
        if (document.activeElement === el) {
          e.preventDefault();
        }
      };

      el.addEventListener('wheel', preventScroll, { passive: false });
      return () => {
        el.removeEventListener('wheel', preventScroll);
      };
    }, []);

    return (
      <div className="relative w-full">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
            {icon}
          </div>
        )}
        <input
          type={type}
          className={cn(
            'flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none disabled:cursor-not-allowed',
            icon ? 'pl-1' : '',
            type === 'number' ? 'no-spinner' : '',
            className
          )}
          onKeyDown={(e) => {
            if (
              type === 'number' &&
              (e.key === 'ArrowUp' || e.key === 'ArrowDown')
            ) {
              e.preventDefault(); // prevent arrow keys from changing value
            }
          }}
          ref={(node) => {
            inputRef.current = node;
            if (typeof ref === 'function') ref(node);
            else if (ref)
              (ref as React.MutableRefObject<HTMLInputElement | null>).current =
                node;
          }}
          {...rest}
          {...(hasValueProp
            ? { value: controlledValue }
            : { defaultValue: props.defaultValue })}
        />
      </div>
    );
  }
);

Input.displayName = 'Input';

export { Input };