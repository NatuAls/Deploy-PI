import React from 'react';
import { createStore } from 'redux';
import { Provider } from 'react-redux';
import { fireEvent, render, screen } from '@testing-library/react';
import Paginado from './Paginado';

jest.mock('../../redux/actions', () => ({
    setCurrentPage: payload => ({ type: 'SET_CURRENT_PAGE', payload })
}));

const paginationReducer = (state = { currentPage: 1 }, action) => (
    action.type === 'SET_CURRENT_PAGE'
        ? { ...state, currentPage: action.payload }
        : state
);

const renderPaginado = (currentPage = 1) => {
    const store = createStore(paginationReducer, { currentPage });
    render(
        <Provider store={store}>
            <Paginado dogsPerPage={8} allDogs={200} />
        </Provider>
    );
};

test('shows no more than ten page numbers and lets you switch page groups', () => {
    renderPaginado();

    expect(screen.getByRole('button', { name: '1' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '10' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: '11' })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Ir al siguiente grupo de páginas' }));

    expect(screen.getByRole('button', { name: '11' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('button', { name: '20' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: '21' })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Ir al grupo de páginas anterior' }));

    expect(screen.getByRole('button', { name: '10' })).toHaveAttribute('aria-current', 'page');
    expect(screen.queryByRole('button', { name: '11' })).not.toBeInTheDocument();
});
