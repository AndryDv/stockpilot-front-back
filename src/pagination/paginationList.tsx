import "../../public/assets/css/pagination/paginationList.scss"
import { useEffect, useState } from "react"
import ReactPaginate from "react-paginate"
import ArrowLeft3 from "../assets/icon/arrowRight3"
import ArrowRight2 from "../assets/icon/arrowRight2"

type dataType<T> = {
    dataPerPage: number
    data: T[]
    dataActuel: (data: T[]) => void
    setStatus: (status: boolean) => void
}

const PaginationList = <T, >({ dataPerPage, data, dataActuel, setStatus}: dataType<T>) => {
    const [currentPage, setCurrentPage] = useState(0)

    const offset = currentPage * dataPerPage
    const currentData = data.slice(offset, offset + dataPerPage)
    const pageCount = Math.ceil(data.length / dataPerPage)

    const handleSelectPage = ({ selected }: any) => {
        setStatus(true)
        setCurrentPage(selected)
    }

    useEffect(() => {
        dataActuel(currentData)
    },[currentPage])

    return (
        <>
            <ReactPaginate
            onPageChange={handleSelectPage}
            previousLabel={<ArrowLeft3 />}
            nextLabel={<ArrowRight2 />}
            pageCount={pageCount}
            breakLabel={'...'}
            breakClassName="label"
            containerClassName="pagination-container"
            previousClassName="pagination-previous"
            nextClassName="pagination-next"
            disabledClassName="disabled-page"
            pageClassName="pagination-page"
            activeClassName="active-page"
            />
        </>
    )
}

export default PaginationList