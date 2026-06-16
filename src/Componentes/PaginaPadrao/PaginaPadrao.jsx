import Banner from '../Banner/Banner';
import { Outlet } from 'react-router';

const PaginaPadrao = () => {
    return (
        <main>  
            <Banner />
            <Outlet />
        </main>
    )
}

export default PaginaPadrao;