import './index.css'

const Chracter = props => {
  const {characterDetails} = props
  const {name, nameLength} = characterDetails

  return (
    <li>
      <p className="individual-chracter">
        {name} : {nameLength}
      </p>
    </li>
  )
}

export default Chracter
