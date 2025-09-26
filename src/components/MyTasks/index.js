import {Component} from 'react'
import {v4 as uuid} from 'uuid'

import Tags from '../Tags'
import Tasks from '../Tasks'

import './index.css'

const tagsList = [
  {
    optionId: 'HEALTH',
    displayText: 'Health',
  },
  {
    optionId: 'EDUCATION',
    displayText: 'Education',
  },
  {
    optionId: 'ENTERTAINMENT',
    displayText: 'Entertainment',
  },
  {
    optionId: 'SPORTS',
    displayText: 'Sports',
  },
  {
    optionId: 'TRAVEL',
    displayText: 'Travel',
  },
  {
    optionId: 'OTHERS',
    displayText: 'Others',
  },
]

class MyTasks extends Component {
  state = {
    taskName: '',
    tagName: tagsList[0].optionId,
    myTasksList: [],
    activeTag: '',
  }

  onClickTag = id => {
    const {activeTag} = this.state
    if (id === activeTag) {
      this.setState({activeTag: ''})
    } else {
      this.setState({activeTag: id})
    }
  }

  submitTask = event => {
    event.preventDefault()
    const {taskName, tagName} = this.state
    const taskDetails = {id: uuid(), tagName, taskName}

    this.setState(prevState => ({
      taskName: '',
      tagName: tagsList[0].optionId,
      myTasksList: [...prevState.myTasksList, taskDetails],
    }))
  }

  onChangeTaskName = event => {
    this.setState({taskName: event.target.value})
  }

  renderTaskField = () => {
    const {taskName} = this.state
    return (
      <div className="inputFieldContainer">
        <label className="title" htmlFor="task">
          Task
        </label>
        <input
          className="inputField"
          type="text"
          value={taskName}
          placeholder="Enter the task here"
          onChange={this.onChangeTaskName}
          id="task"
          required
        />
      </div>
    )
  }

  onChangeTag = event => {
    this.setState({tagName: event.target.value})
  }

  renderTagsField = () => {
    const {tagName} = this.state

    return (
      <div className="inputFieldContainer">
        <label className="title" htmlFor="task">
          Tags
        </label>
        <select
          className="inputField"
          onChange={this.onChangeTag}
          value={tagName}
        >
          {tagsList.map(tagDetails => (
            <option value={tagDetails.optionId} key={tagDetails.optionId}>
              {tagDetails.displayText}
            </option>
          ))}
        </select>
      </div>
    )
  }

  render() {
    const {myTasksList, activeTag} = this.state
    const filteredList = myTasksList.filter(item => item.tagName === activeTag)
    console.log(filteredList)
    const list = activeTag === '' ? myTasksList : filteredList

    return (
      <div className="appContainer">
        <div className="creatingTask">
          <h1 className="mainHeading">Create a Task!</h1>
          <form className="formContainer" onSubmit={this.submitTask}>
            {this.renderTaskField()}
            {this.renderTagsField()}
            <button className="submitButton" type="submit">
              Add Task
            </button>
          </form>
        </div>
        <div className="createdTasks">
          <h1 className="heading">Tags</h1>
          <ul className="tagButton">
            {tagsList.map(item => (
              <Tags
                key={item.optionId}
                activeTag={activeTag}
                tagDetails={item}
                onClickTag={this.onClickTag}
              />
            ))}
          </ul>
          <h1 className="heading">Tasks</h1>
          {myTasksList.length > 0 ? (
            <ul className="myTasks">
              {list.map(item => (
                <Tasks key={item.id} taskDetails={item} />
              ))}
            </ul>
          ) : (
            <p className="noTasks">No Tasks Added Yet</p>
          )}
        </div>
      </div>
    )
  }
}

export default MyTasks
