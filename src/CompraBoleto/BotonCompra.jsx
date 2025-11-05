const BotonCompra = ({ cantidad, onClick }) => {
    return (
        <div style={{ width: "100%", textAlign: "center", marginTop: "20px" }}>
            <button
                onClick={onClick}
                disabled={cantidad === 0}
                style={{
                    padding: "10px 20px",
                    fontSize: "16px",
                    borderRadius: "8px",
                    cursor: cantidad > 0 ? "pointer" : "not-allowed",
                    backgroundColor: "#8a2be2",
                    color: "#fff",
                    border: "none",
                    transition: "0.2s",
                }}
            >
                Aceptar compra ({cantidad})
            </button>
        </div>
    );
};

export default BotonCompra;