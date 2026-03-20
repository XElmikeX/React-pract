export const Square =({isSelected,children,index,updateBoard})=>{

  const className = `square ${isSelected ? 'is-selected': ''}`

  const activeUp = () =>{
    updateBoard(index)
  }
  return(
    <div onClick={activeUp} className={className}>
      {children}
    </div>
  )
}