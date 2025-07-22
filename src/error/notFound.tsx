import React from "react"

const NotFound = () => {

    const pageNotFOund = {
        width: "100%",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
    }

    return (
        <>
            <section id="pageNotFound" style={pageNotFOund}>
                <div id="container">
                    <h1>404 ERROR NOT FOUND</h1>
                </div>
            </section>
        </>
    )
}

export default NotFound