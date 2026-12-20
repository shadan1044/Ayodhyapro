'use client';
import * as React from 'react';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DateCalendar } from '@mui/x-date-pickers/DateCalendar';
import dayjs from 'dayjs';

function CustomCalendarHeader({ currentMonth, onMonthChange }: any) {
    return (
        <div className="flex items-center justify-between px-4 mb-4">
            <button
                onClick={() => onMonthChange(currentMonth.subtract(1, 'month'))}
                className="rounded-[12px] py-[10px] px-[13px] shadow-md"
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="10" height="14" viewBox="0 0 10 14" fill="none">
                    <path
                        d="M1.99683 6.89941L8.39683 2.09941"
                        stroke="#B5B5B5"
                        strokeWidth="3"
                        strokeLinecap="round"
                    />
                    <path
                        d="M1.99683 7.09961L8.39683 11.8996"
                        stroke="#B5B5B5"
                        strokeWidth="3"
                        strokeLinecap="round"
                    />
                </svg>
            </button>
            <div className="text-[20px] font-[500] text-[#2B2B2B]">
                {currentMonth.format('MMMM YYYY')}
            </div>
            <button
                onClick={() => onMonthChange(currentMonth.add(1, 'month'))}
                className="rounded-[12px] py-[10px] px-[13px] shadow-md"
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="10" height="14" viewBox="0 0 10 14" fill="none">
                    <path
                        d="M8.40039 6.89941L2.00039 2.09941"
                        stroke="#B5B5B5"
                        strokeWidth="3"
                        strokeLinecap="round"
                    />
                    <path
                        d="M8.40039 7.09961L2.00039 11.8996"
                        stroke="#B5B5B5"
                        strokeWidth="3"
                        strokeLinecap="round"
                    />
                </svg>
            </button>
        </div>
    );
}

export const dynamic = 'force-dynamic';

export default function Calendar() {
    const [currentMonth, setCurrentMonth] = React.useState(dayjs());
    const [today, setToday] = React.useState(dayjs()); // Use local device date

    React.useEffect(() => {
        const interval = setInterval(() => {
            setToday(dayjs()); // Update today's date dynamically every second
        }, 1000); // Check every second

        return () => clearInterval(interval); // Cleanup on component unmount
    }, []);

    const handleMonthChange = (newMonth: any) => {
        setCurrentMonth(newMonth);
    };

    const isCurrentMonth = currentMonth.isSame(today, 'month');

    return (
        <div className="z-0">
            <LocalizationProvider dateAdapter={AdapterDayjs}>
                <div className="bg-[#F5F5F5] pt-[16px] rounded-[12px] mb-[18px] shadow-lg h-[370px]">
                    <CustomCalendarHeader
                        currentMonth={currentMonth}
                        onMonthChange={handleMonthChange}
                    />
                    <svg
                        className="mx-auto"
                        xmlns="http://www.w3.org/2000/svg"
                        width="330"
                        height="4"
                        viewBox="0 0 330 4"
                        fill="none"
                    >
                        <path d="M0.996826 3.02441L329.001 0.9997" stroke="#C4C4C4" strokeLinecap="round" />
                    </svg>
                    <DateCalendar
                        value={today} // Use dynamically updated today's date
                        onChange={() => { }} // Disable all date selection
                        showDaysOutsideCurrentMonth
                        fixedWeekNumber={6}
                        disablePast // Disable past dates
                        disableFuture // Disable future dates
                        sx={{
                            '& .MuiPickersCalendarHeader-root': {
                                display: 'none',
                            },
                            '& .MuiPickersDay-root': {
                                fontSize: '1rem !important',
                                color: '#A0A0A0',
                                margin: '2px',
                                pointerEvents: 'none',
                                '&.Mui-selected': {
                                    backgroundColor: isCurrentMonth ? '#EF6307' : 'transparent',
                                    borderRadius: '12px',
                                    color: isCurrentMonth ? '#fff' : '#A0A0A0',
                                },
                            },
                            '& .MuiPickersDay-dayOutsideMonth': {
                                color: '#A0A0A0',
                            },
                            '& .MuiPickersSlideTransition-root': {
                                height: 'auto',
                                overflow: 'hidden',
                            },
                            '& .MuiPickersDay-today': {
                                borderColor: isCurrentMonth ? '#EF6307' : 'transparent',
                                backgroundColor: isCurrentMonth ? '#EF6307' : 'transparent',
                                borderRadius: '12px',
                                color: isCurrentMonth ? '#fff' : '#A0A0A0',
                            },
                        }}
                    />
                </div>
            </LocalizationProvider>
        </div>
    );
}
