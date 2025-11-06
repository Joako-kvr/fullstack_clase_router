import React from 'react';
import Axios from 'axios';
import {useState, useEffect} from 'react';
import BasicExample from './components/navbar';

function ListaProductos() {

   /* 
   ekemplo de useeffect
   console.log('componente nuevamente montado');

    useEffect(
        () => {
            console.log('se ejecuta una sola vez')
        }
    )

    return ();*/


    const [products, setProduct] = useState([]);
    useEffect(
        () => {
            Axios.get('http://localhost:3001/api/productos')
                .then((response) => (setProduct(response.data)))
                .catch((error) => console.log(error));
        }, []   /* esto hace que se ejecute una vez */
    );

    return (
        <div>
            <BasicExample/>
            <h2>holis</h2>

            <ul>

                {
                    products.map((product) => {
                        return     <li>{product.nombre_producto}</li>
                    })
                }
            

            </ul>
        </div>
    )

}


export default ListaProductos;