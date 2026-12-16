# Plan — book-table

1. Add typed Customer, Table, Booking, OrderItem, PreOrder and BookingStatus models and a pure BookingService.
2. Use mock tables with capacities; reserve a table for 90 minutes; offer 30-minute starts between 11:00 and the last start 21:30.
3. Build date, time and guest inputs and check availability; when full suggest another available slot.
4. Store the selected table and slot for the next phase, navigate to the pre-order route.
