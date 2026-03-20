import {useState} from 'react'
import './CardDecor.css'
/*
Children: es el que esta dentro de un elemento 
username = 'unknown' : Es un valor q puedes ponerle por defecto (caso que no pusieran un valor a este)
*/
export function Card ({children, username = 'unknown', name, gmail,initialIsFollowing}){

    const [isFollowing, setIsFollowing] = useState(initialIsFollowing)

    const text = isFollowing ? 'Siguiendo' : 'Seguir'
    const butonClass = isFollowing ? 'card-follow-buttom butomActivo' : 'card-follow-buttom'

    const handleClick = () =>{  
        setIsFollowing(!isFollowing)
    }

    return(
        <article className="card-follow">
            <header className="card-follow-header">
                <p className="card-follow-text">{username}</p>
                <img 
                alt="Perfil"
                src={`https://unavatar.io/${username}`}
                className="card-follow-img"
                />
                <strong className="card-follow-text">{name}</strong>
                <strong className="card-follow-text">{gmail}</strong>
                <span>{children}</span>
            </header>

            <aside>
                <button className={butonClass} onClick={handleClick}>
                    <span className='blockData'>{text}</span>
                    <span className='blockHover'>Dejar de Seguir</span>
                </button>
            </aside>
        </article>
    )
}