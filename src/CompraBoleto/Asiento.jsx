const Asiento = ({ id, disponible, seleccionado, onClick }) => {
    const clase = !disponible
        ? "asiento-ocupado"
        : seleccionado
            ? "asiento-seleccionado"
            : "asiento-disponible";

    return (
        <button className={`asiento ${clase}`} onClick={() => onClick(id)}>
            {id}
        </button>
    );
};

export default Asiento;