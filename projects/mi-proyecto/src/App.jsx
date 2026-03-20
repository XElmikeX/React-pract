import { Card } from "./Card.jsx"

/*
card 1: No tiene username
card 2: Ocupa algo en un elemento(se USA el children)
card 3: listado key={username} puedo usar la ID de la BD
*/
export function App (){
    const users = [
        {username: 'Veronica',
        name: 'Pamela Rozales',
        isFollowing: true
        },
        {username: 'Pamela',
        name: 'Gigante v2',
        isFollowing: false
        }
    ]
    return(
        <section className="App">
            {
                users.map(user =>{
                    const {username,name,isFollowing} = user
                    return(
                        <Card 
                        key={username}
                        username={username}
                        name={name}
                        initialIsFollowing = {isFollowing}>
                            Es un mal dia
                        </Card>
                    )
                })
            }
        </section>
        

        /*
        <>
            <Card  
            name="Miguel Martines Pablo" 
            gmail="@Miguelito" >
            </Card>

            <Card 
            username="pherald" 
            name="Rodrigues del Pierola" 
            gmail="@Rodriguez" 
            initialIsFollowing = {false}>
                Es un mal dia
            </Card>
        </>
        */
        
    )
}