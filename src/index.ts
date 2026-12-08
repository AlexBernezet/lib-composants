import type { App, Plugin } from 'vue'
import './styles/index.css'

import CkBadge from './components/CkBadge/CkBadge.vue'
import CkBreadcrumb from './components/CkBreadcrumb/CkBreadcrumb.vue'
import CkBrowserFrame from './components/CkBrowserFrame/CkBrowserFrame.vue'
import CkButton from './components/CkButton/CkButton.vue'
import CkCalendarMonth from './components/CkCalendarMonth/CkCalendarMonth.vue'
import CkCard from './components/CkCard/CkCard.vue'
import CkCaseCard from './components/CkCaseCard/CkCaseCard.vue'
import CkCheckList from './components/CkCheckList/CkCheckList.vue'
import CkCheckbox from './components/CkCheckbox/CkCheckbox.vue'
import CkChip from './components/CkChip/CkChip.vue'
import CkCodeBlock from './components/CkCodeBlock/CkCodeBlock.vue'
import CkContainer from './components/CkContainer/CkContainer.vue'
import CkCtaBand from './components/CkCtaBand/CkCtaBand.vue'
import CkDataTable from './components/CkDataTable/CkDataTable.vue'
import CkDateTabs from './components/CkDateTabs/CkDateTabs.vue'
import CkFactGrid from './components/CkFactGrid/CkFactGrid.vue'
import CkFaqItem from './components/CkFaqItem/CkFaqItem.vue'
import CkFileDrop from './components/CkFileDrop/CkFileDrop.vue'
import CkFlavorCard from './components/CkFlavorCard/CkFlavorCard.vue'
import CkFlavorGrid from './components/CkFlavorGrid/CkFlavorGrid.vue'
import CkFlavorTile from './components/CkFlavorTile/CkFlavorTile.vue'
import CkFooter from './components/CkFooter/CkFooter.vue'
import CkHeader from './components/CkHeader/CkHeader.vue'
import CkHeading from './components/CkHeading/CkHeading.vue'
import CkIcon from './components/CkIcon/CkIcon.vue'
import CkInfoBox from './components/CkInfoBox/CkInfoBox.vue'
import CkInput from './components/CkInput/CkInput.vue'
import CkLogo from './components/CkLogo/CkLogo.vue'
import CkMascotCelebration from './components/CkMascotCelebration/CkMascotCelebration.vue'
import CkModal from './components/CkModal/CkModal.vue'
import CkNavTabs from './components/CkNavTabs/CkNavTabs.vue'
import CkOrderLines from './components/CkOrderLines/CkOrderLines.vue'
import CkOrderRow from './components/CkOrderRow/CkOrderRow.vue'
import CkOrderSummary from './components/CkOrderSummary/CkOrderSummary.vue'
import CkPickupCard from './components/CkPickupCard/CkPickupCard.vue'
import CkPrepPanel from './components/CkPrepPanel/CkPrepPanel.vue'
import CkProductRow from './components/CkProductRow/CkProductRow.vue'
import CkProse from './components/CkProse/CkProse.vue'
import CkQuantityStepper from './components/CkQuantityStepper/CkQuantityStepper.vue'
import CkQuote from './components/CkQuote/CkQuote.vue'
import CkSegmented from './components/CkSegmented/CkSegmented.vue'
import CkSelect from './components/CkSelect/CkSelect.vue'
import CkSerpPreview from './components/CkSerpPreview/CkSerpPreview.vue'
import CkSidebarNav from './components/CkSidebarNav/CkSidebarNav.vue'
import CkSlotEditRow from './components/CkSlotEditRow/CkSlotEditRow.vue'
import CkSlotGroup from './components/CkSlotGroup/CkSlotGroup.vue'
import CkSlotPicker from './components/CkSlotPicker/CkSlotPicker.vue'
import CkStack from './components/CkStack/CkStack.vue'
import CkStatCard from './components/CkStatCard/CkStatCard.vue'
import CkStatusBadge from './components/CkStatusBadge/CkStatusBadge.vue'
import CkStepCard from './components/CkStepCard/CkStepCard.vue'
import CkStepHeading from './components/CkStepHeading/CkStepHeading.vue'
import CkStickyBar from './components/CkStickyBar/CkStickyBar.vue'
import CkSwitch from './components/CkSwitch/CkSwitch.vue'
import CkTextarea from './components/CkTextarea/CkTextarea.vue'
import CkTicket from './components/CkTicket/CkTicket.vue'
import CkWeekBand from './components/CkWeekBand/CkWeekBand.vue'

export * from './components/CkBadge'
export * from './components/CkBreadcrumb'
export * from './components/CkBrowserFrame'
export * from './components/CkButton'
export * from './components/CkCalendarMonth'
export * from './components/CkCard'
export * from './components/CkCaseCard'
export * from './components/CkCheckList'
export * from './components/CkCheckbox'
export * from './components/CkChip'
export * from './components/CkCodeBlock'
export * from './components/CkContainer'
export * from './components/CkCtaBand'
export * from './components/CkDataTable'
export * from './components/CkDateTabs'
export * from './components/CkFactGrid'
export * from './components/CkFaqItem'
export * from './components/CkFileDrop'
export * from './components/CkFlavorCard'
export * from './components/CkFlavorGrid'
export * from './components/CkFlavorTile'
export * from './components/CkFooter'
export * from './components/CkHeader'
export * from './components/CkHeading'
export * from './components/CkIcon'
export * from './components/CkInfoBox'
export * from './components/CkInput'
export * from './components/CkLogo'
export * from './components/CkMascotCelebration'
export * from './components/CkModal'
export * from './components/CkNavTabs'
export * from './components/CkOrderLines'
export * from './components/CkOrderRow'
export * from './components/CkOrderSummary'
export * from './components/CkPickupCard'
export * from './components/CkPrepPanel'
export * from './components/CkProductRow'
export * from './components/CkProse'
export * from './components/CkQuantityStepper'
export * from './components/CkQuote'
export * from './components/CkSegmented'
export * from './components/CkSelect'
export * from './components/CkSerpPreview'
export * from './components/CkSidebarNav'
export * from './components/CkSlotEditRow'
export * from './components/CkSlotGroup'
export * from './components/CkSlotPicker'
export * from './components/CkStack'
export * from './components/CkStatCard'
export * from './components/CkStatusBadge'
export * from './components/CkStepCard'
export * from './components/CkStepHeading'
export * from './components/CkStickyBar'
export * from './components/CkSwitch'
export * from './components/CkTextarea'
export * from './components/CkTicket'
export * from './components/CkWeekBand'
export * from './types'
export { formatPrice } from './utils/format'
export { ORDER_STATUS } from './utils/order-status'

const components = {
  CkBadge,
  CkBreadcrumb,
  CkBrowserFrame,
  CkButton,
  CkCalendarMonth,
  CkCard,
  CkCaseCard,
  CkCheckList,
  CkCheckbox,
  CkChip,
  CkCodeBlock,
  CkContainer,
  CkCtaBand,
  CkDataTable,
  CkDateTabs,
  CkFactGrid,
  CkFaqItem,
  CkFileDrop,
  CkFlavorCard,
  CkFlavorGrid,
  CkFlavorTile,
  CkFooter,
  CkHeader,
  CkHeading,
  CkIcon,
  CkInfoBox,
  CkInput,
  CkLogo,
  CkMascotCelebration,
  CkModal,
  CkNavTabs,
  CkOrderLines,
  CkOrderRow,
  CkOrderSummary,
  CkPickupCard,
  CkPrepPanel,
  CkProductRow,
  CkProse,
  CkQuantityStepper,
  CkQuote,
  CkSegmented,
  CkSelect,
  CkSerpPreview,
  CkSidebarNav,
  CkSlotEditRow,
  CkSlotGroup,
  CkSlotPicker,
  CkStack,
  CkStatCard,
  CkStatusBadge,
  CkStepCard,
  CkStepHeading,
  CkStickyBar,
  CkSwitch,
  CkTextarea,
  CkTicket,
  CkWeekBand,
}

/** Plugin Vue : enregistre tous les composants globalement (app.use(CookiesUI)). */
export const CookiesUI: Plugin = {
  install(app: App) {
    for (const [name, component] of Object.entries(components)) {
      app.component(name, component)
    }
  },
}

export default CookiesUI

declare module 'vue' {
  export interface GlobalComponents {
    CkBadge: typeof CkBadge
    CkBreadcrumb: typeof CkBreadcrumb
    CkBrowserFrame: typeof CkBrowserFrame
    CkButton: typeof CkButton
    CkCalendarMonth: typeof CkCalendarMonth
    CkCard: typeof CkCard
    CkCaseCard: typeof CkCaseCard
    CkCheckList: typeof CkCheckList
    CkCheckbox: typeof CkCheckbox
    CkChip: typeof CkChip
    CkCodeBlock: typeof CkCodeBlock
    CkContainer: typeof CkContainer
    CkCtaBand: typeof CkCtaBand
    CkDataTable: typeof CkDataTable
    CkDateTabs: typeof CkDateTabs
    CkFactGrid: typeof CkFactGrid
    CkFaqItem: typeof CkFaqItem
    CkFileDrop: typeof CkFileDrop
    CkFlavorCard: typeof CkFlavorCard
    CkFlavorGrid: typeof CkFlavorGrid
    CkFlavorTile: typeof CkFlavorTile
    CkFooter: typeof CkFooter
    CkHeader: typeof CkHeader
    CkHeading: typeof CkHeading
    CkIcon: typeof CkIcon
    CkInfoBox: typeof CkInfoBox
    CkInput: typeof CkInput
    CkLogo: typeof CkLogo
    CkMascotCelebration: typeof CkMascotCelebration
    CkModal: typeof CkModal
    CkNavTabs: typeof CkNavTabs
    CkOrderLines: typeof CkOrderLines
    CkOrderRow: typeof CkOrderRow
    CkOrderSummary: typeof CkOrderSummary
    CkPickupCard: typeof CkPickupCard
    CkPrepPanel: typeof CkPrepPanel
    CkProductRow: typeof CkProductRow
    CkProse: typeof CkProse
    CkQuantityStepper: typeof CkQuantityStepper
    CkQuote: typeof CkQuote
    CkSegmented: typeof CkSegmented
    CkSelect: typeof CkSelect
    CkSerpPreview: typeof CkSerpPreview
    CkSidebarNav: typeof CkSidebarNav
    CkSlotEditRow: typeof CkSlotEditRow
    CkSlotGroup: typeof CkSlotGroup
    CkSlotPicker: typeof CkSlotPicker
    CkStack: typeof CkStack
    CkStatCard: typeof CkStatCard
    CkStatusBadge: typeof CkStatusBadge
    CkStepCard: typeof CkStepCard
    CkStepHeading: typeof CkStepHeading
    CkStickyBar: typeof CkStickyBar
    CkSwitch: typeof CkSwitch
    CkTextarea: typeof CkTextarea
    CkTicket: typeof CkTicket
    CkWeekBand: typeof CkWeekBand
  }
}
