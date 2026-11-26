import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setCurrentPage } from "../../redux/actions";
import './Paginado.css'

const Paginado = ({dogsPerPage, allDogs}) => {
    const currentPage = useSelector(state => state.currentPage)
    const dispatch = useDispatch();
    const totalPages = Math.ceil(allDogs / dogsPerPage);
    const firstPage = Math.floor((currentPage - 1) / 10) * 10 + 1;
    const lastPage = Math.min(firstPage + 9, totalPages);
    const pageNumbers = Array.from(
        { length: lastPage - firstPage + 1 },
        (_, index) => firstPage + index
    );

    function paginado(number){
        dispatch(setCurrentPage(number))
    }

    return(
        <div className="divpages">
            <button
                type="button"
                className="prevbutton"
                onClick={() => paginado(currentPage === 1 ? totalPages : currentPage - 1)}
            >
                Anterior
            </button>
            {firstPage > 1 && <button
                type="button"
                className="buttonpage pagebreakbutton"
                aria-label="Ir al grupo de páginas anterior"
                onClick={() => paginado(firstPage - 1)}
            >
                …
            </button>}
            {pageNumbers.map(number => (
                <button
                    type="button"
                    className={`${currentPage === number ? 'currentbutton' : 'buttonpage'}`}
                    aria-current={currentPage === number ? 'page' : undefined}
                    key={number}
                    onClick={() => paginado(number)}
                >
                    {number}
                </button>
            ))}
            {lastPage < totalPages && <button
                type="button"
                className="buttonpage pagebreakbutton"
                aria-label="Ir al siguiente grupo de páginas"
                onClick={() => paginado(lastPage + 1)}
            >
                …
            </button>}
            <button
                type="button"
                className="nextbutton"
                onClick={() => paginado(currentPage === totalPages ? 1 : currentPage + 1)}
            >
                Siguiente
            </button>
        </div>
    )
}

export default Paginado;