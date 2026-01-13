import {combineReducers} from '@reduxjs/toolkit';
import bookingFormReducer from './bookingFormSlice.ts';

export const rootReducer = combineReducers({
    bookingForm: bookingFormReducer,
});