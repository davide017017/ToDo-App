import React, { useState } from 'react';

interface IconButtonProps extends Omit<React.ComponentPropsWithRef<'button'>, 'aria-label' | 'children'> {
    label: string;
    Icon: React.ElementType;
    variant?: 'primary' | 'secondary' | 'danger';
    // A sinistra per i pulsanti sul bordo destro: il tooltip non esce dallo schermo.
    tooltipSide?: 'top' | 'top-end' | 'left';
}

const VARIANT_CLASSES = { primary: 'btn-primary', secondary: 'btn-secondary', danger: 'btn-danger' };

const TOOLTIP_CLASSES = {
    top: 'bottom-full left-0 mb-2',
    'top-end': 'bottom-full right-0 mb-2',
    left: 'right-full top-1/2 mr-2 -translate-y-1/2',
};

const IconButton: React.FC<IconButtonProps> = ({
    label, Icon, variant = 'secondary', tooltipSide = 'top', type = 'button', className = '', onClick, onKeyDown, ...buttonProps
}) => {
    const [isTooltipVisible, setIsTooltipVisible] = useState(false);

    return (
        <span
            className="relative inline-flex shrink-0"
            onPointerEnter={event => { if (event.pointerType === 'mouse') setIsTooltipVisible(true); }}
            onPointerLeave={() => setIsTooltipVisible(false)}
        >
            <button
                {...buttonProps}
                type={type}
                aria-label={label}
                onFocus={event => setIsTooltipVisible(event.currentTarget.matches(':focus-visible'))}
                onBlur={() => setIsTooltipVisible(false)}
                onClick={event => {
                    setIsTooltipVisible(false);
                    onClick?.(event);
                }}
                onKeyDown={event => {
                    if (event.key === 'Escape') setIsTooltipVisible(false);
                    onKeyDown?.(event);
                }}
                className={`btn btn-square ${VARIANT_CLASSES[variant]} ${className}`}
            >
                <Icon className="h-5 w-5" aria-hidden="true" />
            </button>
            {isTooltipVisible && (
                <span
                    aria-hidden="true"
                    data-tooltip
                    className={`pointer-events-none absolute z-20 whitespace-nowrap rounded border border-slate-400 bg-slate-900 px-2 py-1 text-xs text-white ${TOOLTIP_CLASSES[tooltipSide]}`}
                >
                    {label}
                </span>
            )}
        </span>
    );
};

export default IconButton;
