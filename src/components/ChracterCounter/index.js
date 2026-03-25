import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import Chracter from '../Chracter'
import './index.css'

class ChracterCounter extends Component {
  state = {
    userInput: '',
    chractersList: [],
  }

  onChangeUserInput = event => {
    this.setState({userInput: event.target.value})
  }

  onSubmitInput = event => {
    event.preventDefault()
    const {userInput} = this.state
    const details = {
      id: uuidv4(),
      name: userInput,
      nameLength: userInput.length,
    }
    this.setState(prevState => ({
      chractersList: [...prevState.chractersList, details],
      userInput: '',
    }))
  }

  render() {
    const {userInput, chractersList} = this.state
    const chractersListLength = chractersList.length
    return (
      <div className='bg-container'>
        <div className='count-list-container'>
          <h1 className='count-heading'>Count the characters like a Boss</h1>
          {chractersListLength > 0 ? (
            <ul className='characters-ul'>
              {chractersList.map(eachItem => (
                <Chracter characterDetails={eachItem} key={eachItem.id} />
              ))}
            </ul>
          ) : (
            <img
              src='https://assets.ccbp.in/frontend/react-js/no-user-inputs-img.png'
              className='no-img'
              alt='no user inputs'
            />
          )}
        </div>
        <div className='input-container'>
          <h1 className='input-container-heading'>Character Counter</h1>
          <form onSubmit={this.onSubmitInput} className='form-container'>
            <input
              type='text'
              className='ip'
              placeholder='Enter the Characters here'
              value={userInput}
              onChange={this.onChangeUserInput}
            />
            <button type='submit' className='add-btn'>
              Add
            </button>
          </form>
        </div>
      </div>
    )
  }
}

export default ChracterCounter
