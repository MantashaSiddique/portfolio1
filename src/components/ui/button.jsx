import React from 'react';
export const Button = React.forwardRef(({ className, variant, asChild, ...props }, ref) => {
    const Comp = asChild ? props.children.type : "button";
    const childProps = asChild ? { ...props.children.props, ...props, children: undefined } : props;
    return <Comp ref={ref} className={\inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 \\} {...childProps}>{asChild ? props.children.props.children : props.children}</Comp>;
});
