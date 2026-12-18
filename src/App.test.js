import { addBooking, saveBooking, getBooking, removeBooking } from './data/bookingData';

describe('booking storage', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test('saveBooking replaces the existing booking list instead of appending duplicates', () => {
    saveBooking([{ id: 'first', errand: 'Groceries', description: 'milk' }]);
    saveBooking([{ id: 'second', errand: 'Delivery', description: 'parcel' }]);

    expect(getBooking()).toHaveLength(1);
    expect(getBooking()[0]).toMatchObject({ id: 'second', errand: 'Delivery' });
  });

  test('addBooking appends a booking to the existing list', () => {
    saveBooking([{ id: 'first', errand: 'Groceries', description: 'milk' }]);

    addBooking({ id: 'second', errand: 'Delivery', description: 'parcel' });

    expect(getBooking()).toHaveLength(2);
    expect(getBooking().map((booking) => booking.id)).toEqual(['first', 'second']);
  });

  test('removeBooking deletes the matching booking', () => {
    saveBooking([
      { id: 'one', errand: 'Groceries', description: 'milk' },
      { id: 'two', errand: 'Delivery', description: 'parcel' }
    ]);

    removeBooking('one');

    expect(getBooking()).toHaveLength(1);
    expect(getBooking()[0].id).toBe('two');
  });
});
