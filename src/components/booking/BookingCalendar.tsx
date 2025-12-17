'use client';

import { useMemo } from 'react';
import { DayPicker } from 'react-day-picker';
import { format, addDays, isBefore, startOfDay } from 'date-fns';
import { cn } from '@/lib/utils';
import { pricingConfig } from '@/data/media';

interface BookingCalendarProps {
  selectedDate: Date | null;
  onDateSelect: (date: Date | undefined) => void;
  unavailableDates?: Date[];
}

export function BookingCalendar({
  selectedDate,
  onDateSelect,
  unavailableDates = [],
}: BookingCalendarProps) {
  const today = startOfDay(new Date());
  const minDate = addDays(today, pricingConfig.advanceBookingDays);
  const maxDate = addDays(today, pricingConfig.maxBookingDays);

  const disabledDays = useMemo(() => {
    return [
      { before: minDate },
      { after: maxDate },
      ...unavailableDates.map((date) => startOfDay(date)),
    ];
  }, [minDate, maxDate, unavailableDates]);

  return (
    <div className="booking-calendar">
      <DayPicker
        mode="single"
        selected={selectedDate || undefined}
        onSelect={onDateSelect}
        disabled={disabledDays}
        fromDate={minDate}
        toDate={maxDate}
        showOutsideDays={false}
        classNames={{
          months: 'flex flex-col sm:flex-row gap-4',
          month: 'space-y-4',
          caption: 'flex justify-center pt-1 relative items-center',
          caption_label: 'text-lg font-display text-brand-cream',
          nav: 'flex items-center gap-1',
          nav_button: cn(
            'h-9 w-9 bg-transparent p-0 rounded-sm',
            'text-brand-cream/60 hover:text-brand-cream hover:bg-brand-graphite',
            'transition-colors focus:outline-none focus:ring-2 focus:ring-brand-gold/50'
          ),
          nav_button_previous: 'absolute left-1',
          nav_button_next: 'absolute right-1',
          table: 'w-full border-collapse',
          head_row: 'flex',
          head_cell: cn(
            'text-brand-smoke text-sm font-medium',
            'w-10 h-10 flex items-center justify-center'
          ),
          row: 'flex w-full mt-1',
          cell: 'relative p-0 text-center focus-within:relative',
          day: cn(
            'h-10 w-10 p-0 font-normal rounded-sm',
            'text-brand-cream/80 hover:text-brand-cream',
            'hover:bg-brand-graphite transition-colors',
            'focus:outline-none focus:ring-2 focus:ring-brand-gold/50',
            'aria-selected:opacity-100'
          ),
          day_selected: cn(
            'bg-brand-gold text-brand-charcoal',
            'hover:bg-brand-gold hover:text-brand-charcoal'
          ),
          day_today: 'border border-brand-gold/50',
          day_outside: 'text-brand-smoke/30 opacity-50',
          day_disabled: 'text-brand-smoke/30 cursor-not-allowed hover:bg-transparent',
          day_hidden: 'invisible',
        }}
        components={{
          IconLeft: () => (
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          ),
          IconRight: () => (
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          ),
        }}
      />

      <div className="mt-4 pt-4 border-t border-brand-smoke/20 text-sm text-brand-smoke">
        <p>Bookings require {pricingConfig.advanceBookingDays} days advance notice</p>
        {selectedDate && (
          <p className="mt-2 text-brand-gold">
            Selected: {format(selectedDate, 'EEEE, MMMM d, yyyy')}
          </p>
        )}
      </div>
    </div>
  );
}
