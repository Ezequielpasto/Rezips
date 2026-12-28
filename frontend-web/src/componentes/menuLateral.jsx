import '../estilos/menuLateral.css'
import { useState, useCallback } from 'react'
import Notificacion from './notificacion'
import { NavLink, Link } from 'react-router-dom'
import { Plus, House, Heart, Bookmark, Settings, LockKeyhole } from 'lucide-react'
import logoRezips from '../../public/logo.png'

function MenuLateral(){
    const usuarioActual = JSON.parse(localStorage.getItem('usuario'))
    const [notificacion, setNotificacion] = useState(null)
    const CerrarNotificacion = useCallback(() => {
            setNotificacion(null)
        }, [])
    function MostrarNotificacion(mensaje, tipo = 'exito') {
        setNotificacion({ mensaje, tipo })
    }

    return(
        <>
            <Notificacion
                    mensaje={notificacion?.mensaje}
                    tipo={notificacion?.tipo}
                    onCerrar={CerrarNotificacion}
                />
            <nav className="lateral">
                <ul className='enlaces'>
                    <li className='logo'>
                        <Link to="/principal">
                            <img src={logoRezips} alt="Rezips" />
                        </Link>
                    </li>
                    <li className='crear'>
                        <Link to="/crearReceta" className='crearReceta' 
                        onClick={(event) => {if(!usuarioActual){event.preventDefault(); MostrarNotificacion('Debes iniciar sesión', 'advertencia')}}}> 
                        {usuarioActual ? <Plus size={30} style={{paddingRight: 10}}/> : <LockKeyhole style={{paddingRight: 10}}/>}
                        Crear receta
                        </Link>
                    </li>
                    <li>
                        <NavLink to="/principal">
                        <House style={{paddingRight: 10}}/>Página principal</NavLink>
                    </li>
                    <li>
                        <NavLink to="/meGusta"
                        onClick={(event) => {if(!usuarioActual){event.preventDefault(); MostrarNotificacion('Debes iniciar sesión', 'advertencia')}}}>
                        {usuarioActual ? <Heart style={{paddingRight: 10}}/> : <LockKeyhole style={{paddingRight: 10}}/>}
                        Me gusta
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/guardados"
                        onClick={(event) => {if(!usuarioActual){event.preventDefault(); MostrarNotificacion('Debes iniciar sesión', 'advertencia')}}}>
                        {usuarioActual ? <Bookmark style={{paddingRight: 10}}/> : <LockKeyhole style={{paddingRight: 10}}/>}
                        Guardado
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/configuracion"
                        onClick={(event) => {if(!usuarioActual){event.preventDefault(); MostrarNotificacion('Debes iniciar sesión', 'advertencia')}}}>
                        {usuarioActual ? <Settings style={{paddingRight: 10}}/> : <LockKeyhole style={{paddingRight: 10}}/>}
                        Configuración
                        </NavLink>
                    </li>
                </ul>

                {usuarioActual ? <Link to="/perfil" className='perfil'>
                    {usuarioActual?.imagen_perfil ? (
                        <img
                            src={usuarioActual.imagen_perfil}
                            alt="Foto de perfil"
                            className="fotoPerfilMenu"
                        />
                    ) : (
                        <>
                            {usuarioActual?.nombre?.[0]}
                            {usuarioActual?.apellido?.[0]}
                        </>
                    )}
                </Link> : ""}
            </nav>
        </>
    )
}

export default MenuLateral
