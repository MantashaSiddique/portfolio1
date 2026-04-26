import React from 'react';
export const Dialog = ({ open, onOpenChange, children }) => {
    if (!open) return null;
    return <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm" onClick={() => onOpenChange(false)}>
        <div className="fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg sm:rounded-lg" onClick={e => e.stopPropagation()}>
            {children}
        </div>
    </div>
};
export const DialogContent = ({ children, className }) => <div className={className}>{children}</div>;
export const DialogHeader = ({ children, className }) => <div className={\lex flex-col space-y-1.5 text-center sm:text-left \\}>{children}</div>;
export const DialogTitle = ({ children, className }) => <h2 className={\	ext-lg font-semibold leading-none tracking-tight \\}>{children}</h2>;
