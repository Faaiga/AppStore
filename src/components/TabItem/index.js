import './index.css'

const TabItem = props => {
  const {tabDetails, updateTab, isActive} = props
  const {displayText} = tabDetails
  const tabClicked = () => {
    updateTab(tabDetails)
  }
  const activeTab = isActive ? 'active-tab' : ''

  return (
    <li className="tab-item">
      <button
        type="button"
        onClick={tabClicked}
        className={`btn tab-item ${activeTab}`}
      >
        {displayText}
      </button>
    </li>
  )
}

export default TabItem
