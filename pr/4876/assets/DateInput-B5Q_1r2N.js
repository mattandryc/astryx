import{i as e,s as t}from"./preload-helper-CT_b8DTk.js";import{t as n}from"./react-B7Te67-h.js";import{c as ee,l as r,n as te,s as i,t as a,u as ne}from"./themeProps-BLML-F6E.js";import{E as re,J as ie,O as ae,V as o,Z as s,m as oe,nt as se,pt as c,t as l}from"./utils-BesPgzBU.js";import{t as u}from"./jsx-runtime-DqZldVDK.js";import{n as ce}from"./useTooltip-DVJR6_fE.js";import{n as le,t as d}from"./Spinner-CRl66jV7.js";import{n as ue,t as de}from"./VisuallyHidden-DDrJpIxj.js";import{n as f,r as fe}from"./SizeContext-fcGnTOs5.js";import{r as pe,t as p}from"./i18n-B9wmCCUW.js";import{t as me}from"./Icon-CkjDmmF2.js";import{t as m}from"./Icon-DzF2ts4S.js";import{n as he}from"./usePopover-1LF9y1RF.js";import{t as h}from"./Popover-BtFbWpXO.js";import{t as g}from"./Tooltip-BVNNqKc0.js";import{a as ge,i as _}from"./hooks-BFGrnlPO.js";import{i as v,n as _e,o as ve,t as y}from"./Calendar-DaV10GYA.js";import{t as ye}from"./Field-Bt9WyPhC.js";import{a as be,c as b,n as xe,o as Se,s as Ce,t as x}from"./Field-ChCZHENr.js";import{a as S,i as we,n as C,r as Te}from"./InputGroupContext-DfUisVOG.js";function w({label:e,isLabelHidden:t=!1,description:n,isOptional:r=!1,isRequired:i=!1,isDisabled:a=!1,disabledMessage:s,value:l,onChange:u,changeAction:d,isLoading:de=!1,min:f,max:p,dateConstraints:m,placeholder:h,size:g,status:_,statusVariant:v=`attached`,labelTooltip:y,hasClear:x=!1,numberOfMonths:S=1,weekStartsOn:C,format:w=`date_long`,width:O,xstyle:k,className:Ee,style:De,ref:Oe,...ke}){let A=pe(),Ae=h??A(`@astryx.dateInput.placeholder`),j=fe(g,`md`),M=(0,T.useId)(),N=(0,T.useId)(),P=(0,T.useId)(),F=(0,T.useId)(),I=(0,T.useRef)(null),L=(0,T.useRef)(null),R=(0,T.useRef)(void 0),z=Te(),[,B]=(0,T.useTransition)(),[V,H]=(0,T.useOptimistic)(l),U=de||V!==l,W=a||U,G=a&&!!s,K=ce({placement:`above`,focusTrigger:`always`,isEnabled:G}),{isDateDisabled:q}=ve({min:f,max:p,dateConstraints:m}),{statusIcon:je,describedBy:Me}=ge({status:_,statusVariant:v,isInGroup:!!z}),{ariaLabelledBy:Ne,ariaDescribedBy:Pe}=oe(N,[n?P:null,v!==`tooltip`&&_?.message?F:null,Me,G?K.describedBy:null],z),[J,Y]=(0,T.useState)(null),Fe=(0,T.useRef)(l);l!==Fe.current&&(Fe.current=l,l!==R.current&&(R.current=void 0,J!==null&&Y(null)));let Ie=(0,T.useCallback)(e=>typeof w==`function`?w(e):ie(se(e),w),[w]),Le=J===null?V&&/^\d{4}-\d{2}-\d{2}$/.test(V)?Ie(V):``:J,X=J===null||!J.trim()?!0:o(J)!==null,Z=he({dialogLabel:A(`@astryx.dateInput.dialogLabel`),closeButtonLabel:A(`@astryx.dateInput.closeCalendar`),onHide:()=>I.current?.focus()}),Re=(0,T.useCallback)(()=>{W||(Z.isOpen?Z.hide():Z.show())},[W,Z]),ze=(0,T.useCallback)(()=>{!W&&!Z.isOpen&&Z.show({skipAutoFocus:!0})},[W,Z]),Q=(0,T.useCallback)(e=>{U||(u?.(e),d&&B(async()=>{H(e),await d(e)}))},[U,u,d,B,H]),Be=(0,T.useCallback)(()=>{Q(void 0),I.current?.focus()},[Q]),Ve=(0,T.useCallback)(e=>{Q(e),Y(null),Z.hide()},[Q,Z]),He=(0,T.useCallback)(e=>{if(W)return;let t=e.target.value;Y(t);let n=o(t);if(n&&c(n)!==l&&!q(n)){let e=c(n);R.current=e,Q(e),L.current?.navigateTo(e)}},[l,Q,q,W]),$=(0,T.useCallback)(()=>{if(J===null)return;if(!J.trim()){l!==void 0&&Q(void 0),Y(null);return}let e=o(J);if(e&&!q(e)){let t=c(e);t!==l&&Q(t)}Y(null)},[J,l,Q,q]),Ue=(0,T.useCallback)(()=>{$()},[$]),We=(0,T.useCallback)(e=>{e.key===`Escape`&&Z.isOpen?(e.preventDefault(),Z.hide()):(e.key===`ArrowDown`||e.altKey&&e.key===`ArrowDown`)&&!Z.isOpen?(e.preventDefault(),W||Z.show({skipAutoFocus:!0})):e.key===`Enter`&&(e.preventDefault(),$())},[Z,$,W]),Ge=(0,E.jsxs)(`div`,{ref:e=>{Z.triggerRef(e),K.ref(e)},...ke,...ae(te(`date-input`,{size:j,status:_?.type??null,disabled:a?`disabled`:null}),ne(b.base,D[j],W&&b.disabled,_&&be[_.type],_&&!W&&Ce[_.type],_&&Se[_.type],z&&we.inGroup,k),Ee,De),children:[z&&(0,E.jsx)(ue,{id:N,children:e}),(0,E.jsx)(`button`,{type:`button`,onClick:Re,disabled:W,"aria-label":Z.isOpen?A(`@astryx.dateInput.toggleCalendarClose`):A(`@astryx.dateInput.openCalendar`),...{0:{className:`astryx78zum5 astryx6s0dn4 astryxl56j7k astryx1717udv astryx1ghz6dp astryxc342km astryxng3xce astryxjbqb8w astryx1ypdohk astryxh6dtrn astryx1a2a7pz astryx1p25gnr astryx1y3gkto`},1:{className:`astryx78zum5 astryx6s0dn4 astryxl56j7k astryx1717udv astryx1ghz6dp astryxc342km astryxng3xce astryxjbqb8w astryxh6dtrn astryx1a2a7pz astryx1p25gnr astryx1y3gkto astryx1h6gzvc`}}[!!W<<0],children:(0,E.jsx)(me,{icon:`calendar`,size:`sm`,color:`secondary`,...te(`date-input-toggle-icon`,{state:Z.isOpen?`expanded`:`collapsed`})})}),(0,E.jsx)(`input`,{ref:re(Oe,I),id:M,type:`text`,role:`combobox`,value:Le,onChange:He,onBlur:Ue,onClick:ze,onKeyDown:We,placeholder:Ae,disabled:W&&!G,"aria-disabled":G?`true`:void 0,readOnly:G||void 0,"aria-labelledby":Ne,"aria-describedby":Pe,"aria-required":i===!0?`true`:void 0,"aria-invalid":_?.type===`error`||!X?`true`:void 0,"aria-busy":U||void 0,"aria-expanded":Z.isOpen,"aria-haspopup":`dialog`,"aria-controls":Z.isOpen?Z.id:void 0,"aria-autocomplete":`none`,autoComplete:`off`,...{0:{className:`astryx1lliihq astryx98rzlu astryxeuugli astryxc342km astryxng3xce astryx1717udv astryx9ynric astryxjm74w1 astryx6pjikd astryxw6l6zx astryx1tgivj0 astryxjbqb8w astryx1a2a7pz astryxeyghm5`},2:{className:`astryx1lliihq astryx98rzlu astryxeuugli astryxc342km astryxng3xce astryx1717udv astryx9ynric astryxjm74w1 astryx6pjikd astryxw6l6zx astryx1tgivj0 astryxjbqb8w astryx1a2a7pz astryxeyghm5 astryx1h6gzvc`},1:{className:`astryx1lliihq astryx98rzlu astryxeuugli astryxc342km astryxng3xce astryx1717udv astryx9ynric astryxjm74w1 astryx6pjikd astryxw6l6zx astryxjbqb8w astryx1a2a7pz astryxeyghm5 astryxv1l7n4`},3:{className:`astryx1lliihq astryx98rzlu astryxeuugli astryxc342km astryxng3xce astryx1717udv astryx9ynric astryxjm74w1 astryx6pjikd astryxw6l6zx astryxjbqb8w astryx1a2a7pz astryxeyghm5 astryx1h6gzvc astryxv1l7n4`}}[!!W<<1|!X<<0]}),(0,E.jsx)(ue,{as:`div`,role:`alert`,"aria-live":`assertive`,children:X?``:`Invalid date`}),x&&l!==void 0&&!W&&(0,E.jsx)(xe,{label:A(`@astryx.dateInput.clear`,{label:e}),onClick:Be,iconClassName:ee(`date-input-clear-icon`)}),U&&(0,E.jsx)(le,{size:`sm`}),je,Z.render((0,E.jsx)(_e,{handleRef:L,mode:`single`,value:V,onChange:Ve,min:f,max:p,dateConstraints:m,numberOfMonths:S,weekStartsOn:C}),{placement:`below`,alignment:`start`}),G&&K.renderTooltip(s)]});return z?Ge:(0,E.jsx)(ye,{label:e,isLabelHidden:t,description:n,inputID:M,descriptionID:n?P:void 0,isOptional:r,isRequired:i,isDisabled:a,status:_?{type:_.type,message:_.message,messageID:_.message?F:void 0}:void 0,statusVariant:v,labelTooltip:y,width:O,children:Ge})}var T,E,D,O=e((()=>{T=t(n(),1),r(),x(),m(),de(),C(),S(),f(),d(),y(),v(),_(),h(),g(),l(),s(),E=u(),a(),i(),p(),D={sm:{kZKoxP:`astryx6k0iem`,k7Eaqz:`astryxfb3i0g`,$$css:!0},md:{kZKoxP:`astryx1ueg155`,k7Eaqz:`astryxfb3i0g`,$$css:!0},lg:{kZKoxP:`astryxssyfek`,k7Eaqz:`astryxfb3i0g`,$$css:!0}},w.displayName=`DateInput`,w.__docgenInfo={description:`A date picker component combining a text input with a calendar popover.

@example
\`\`\`
<DateInput
  label="Event date"
  value={date}
  onChange={setDate}
/>
\`\`\``,methods:[],displayName:`DateInput`,props:{ref:{required:!1,tsType:{name:`ReactRef`,raw:`React.Ref<HTMLInputElement>`,elements:[{name:`HTMLInputElement`}]},description:`Ref forwarded to the root element`},label:{required:!0,tsType:{name:`string`},description:`Label text for the input (required for accessibility).`},isLabelHidden:{required:!1,tsType:{name:`boolean`},description:`Whether to visually hide the label (still accessible to screen readers).
@default false`,defaultValue:{value:`false`,computed:!1}},description:{required:!1,tsType:{name:`string`},description:`Description text displayed between the label and input.`},isOptional:{required:!1,tsType:{name:`boolean`},description:`Whether the field is optional. Mutually exclusive with isRequired.
@default false`,defaultValue:{value:`false`,computed:!1}},isRequired:{required:!1,tsType:{name:`boolean`},description:`Whether the field is required. Mutually exclusive with isOptional.
@default false`,defaultValue:{value:`false`,computed:!1}},isDisabled:{required:!1,tsType:{name:`boolean`},description:`Whether the input is disabled.
@default false`,defaultValue:{value:`false`,computed:!1}},disabledMessage:{required:!1,tsType:{name:`string`},description:`Explains why the input is disabled. When set together with
\`isDisabled\`, the input shows a tooltip with this text on hover and
keyboard focus, and the field stays focusable (via \`aria-disabled\`)
so the reason is discoverable by keyboard and assistive technology.
Typing and calendar activation stay blocked.

Use this instead of wrapping a disabled input in \`Tooltip\` — disabled
controls don't emit the pointer events an external tooltip needs.

@example
\`\`\`
<DateInput
  label="Event date"
  value={date}
  onChange={setDate}
  isDisabled
  disabledMessage="You need the Editor role to change this"
/>
\`\`\``},value:{required:!1,tsType:{name:`literal`,value:"`${number}${number}${number}${number}-${number}${number}-${number}${number}`"},description:`The selected date in ISO format (YYYY-MM-DD).`},onChange:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(value: ISODateString | undefined) => void`,signature:{arguments:[{type:{name:`union`,raw:`ISODateString | undefined`,elements:[{name:`literal`,value:"`${number}${number}${number}${number}-${number}${number}-${number}${number}`"},{name:`undefined`}]},name:`value`}],return:{name:`void`}}},description:`Callback fired when the date changes.
Called with undefined when input is cleared.`},changeAction:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(value: ISODateString | undefined) => void | Promise<void>`,signature:{arguments:[{type:{name:`union`,raw:`ISODateString | undefined`,elements:[{name:`literal`,value:"`${number}${number}${number}${number}-${number}${number}-${number}${number}`"},{name:`undefined`}]},name:`value`}],return:{name:`union`,raw:`void | Promise<void>`,elements:[{name:`void`},{name:`Promise`,elements:[{name:`void`}],raw:`Promise<void>`}]}}},description:`Async action on change. Fires after onChange.`},isLoading:{required:!1,tsType:{name:`boolean`},description:`Whether the input is in a loading state.
@default false`,defaultValue:{value:`false`,computed:!1}},min:{required:!1,tsType:{name:`literal`,value:"`${number}${number}${number}${number}-${number}${number}-${number}${number}`"},description:`Minimum selectable date in ISO format.`},max:{required:!1,tsType:{name:`literal`,value:"`${number}${number}${number}${number}-${number}${number}-${number}${number}`"},description:`Maximum selectable date in ISO format.`},dateConstraints:{required:!1,tsType:{name:`ReadonlyArray`,elements:[{name:`signature`,type:`function`,raw:`(date: Date) => boolean`,signature:{arguments:[{type:{name:`Date`},name:`date`}],return:{name:`boolean`}}}],raw:`ReadonlyArray<(date: Date) => boolean>`},description:`Custom date constraint functions. Date is disabled if ANY function returns false.`},placeholder:{required:!1,tsType:{name:`string`},description:`Placeholder text shown when no date is selected.
@default "Select a date"`},size:{required:!1,tsType:{name:`unknown`},description:`The size of the input.
- 'sm': Compact size (18px height)
- 'md': Default size (26px height)
@default 'md'`},status:{required:!1,tsType:{name:`InputStatus`},description:`Status indicator for the input.
When set, displays a colored border and status icon.
If message is provided, displays below the input.`},statusVariant:{required:!1,tsType:{name:`FieldStatusVariantMap`},description:`How the status message is placed relative to the input.
- 'attached': message overlaps directly below the input (bordered treatment)
- 'detached': message floats below as a separate element with spacing
- 'tooltip': no message box; the status icon becomes a focusable info-tip button that reveals the message on hover, keyboard focus, or tap
@default 'attached'`,defaultValue:{value:`'attached'`,computed:!1}},width:{required:!1,tsType:{name:`union`,raw:`number | string`,elements:[{name:`number`},{name:`string`}]},description:"Width of the field. Numbers are treated as pixels, strings are used as-is\n(e.g. `'100%'`). Sizes the whole field (label, control, and status) so they\nstay aligned, unlike setting width via `xstyle`/`className`/`style`."},labelTooltip:{required:!1,tsType:{name:`string`},description:`Tooltip text to display in an info icon at the end of the label.`},hasClear:{required:!1,tsType:{name:`boolean`},description:`Whether to show a clear button when a date is set.
When clicked, resets the value to undefined and returns focus to the input.
@default false`,defaultValue:{value:`false`,computed:!1}},numberOfMonths:{required:!1,tsType:{name:`union`,raw:`1 | 2`,elements:[{name:`literal`,value:`1`},{name:`literal`,value:`2`}]},description:`Number of months to display in the calendar popover.
@default 1`,defaultValue:{value:`1`,computed:!1}},weekStartsOn:{required:!1,tsType:{name:`union`,raw:`DayOfWeek | DayOfWeekName`,elements:[{name:`union`,raw:`0 | 1 | 2 | 3 | 4 | 5 | 6`,elements:[{name:`literal`,value:`0`},{name:`literal`,value:`1`},{name:`literal`,value:`2`},{name:`literal`,value:`3`},{name:`literal`,value:`4`},{name:`literal`,value:`5`},{name:`literal`,value:`6`}]},{name:`union`,raw:`| 'sun'
| 'mon'
| 'tue'
| 'wed'
| 'thu'
| 'fri'
| 'sat'`,elements:[{name:`literal`,value:`'sun'`},{name:`literal`,value:`'mon'`},{name:`literal`,value:`'tue'`},{name:`literal`,value:`'wed'`},{name:`literal`,value:`'thu'`},{name:`literal`,value:`'fri'`},{name:`literal`,value:`'sat'`}]}]},description:`First day of week in the calendar popover. Accepts a number
(0 = Sunday … 6 = Saturday) or a three-letter day name ('sun'–'sat',
case-insensitive).
@default 0`},format:{required:!1,tsType:{name:`union`,raw:`DateInputFormat | ((value: ISODateString) => string)`,elements:[{name:`Extract`,elements:[{name:`union`,raw:`| 'relative'
| 'relative_short'
| 'auto'
| 'date'
| 'date_long'
| 'date_weekday'
| 'date_time'
| 'time'
| 'system_date'
| 'system_date_time'
| 'system_time'
| 'unix_seconds'`,elements:[{name:`literal`,value:`'relative'`},{name:`literal`,value:`'relative_short'`},{name:`literal`,value:`'auto'`},{name:`literal`,value:`'date'`},{name:`literal`,value:`'date_long'`},{name:`literal`,value:`'date_weekday'`},{name:`literal`,value:`'date_time'`},{name:`literal`,value:`'time'`},{name:`literal`,value:`'system_date'`},{name:`literal`,value:`'system_date_time'`},{name:`literal`,value:`'system_time'`},{name:`literal`,value:`'unix_seconds'`}]},{name:`union`,raw:`'date' | 'date_long' | 'date_weekday' | 'system_date'`,elements:[{name:`literal`,value:`'date'`},{name:`literal`,value:`'date_long'`},{name:`literal`,value:`'date_weekday'`},{name:`literal`,value:`'system_date'`}]}],raw:`Extract<
  TimestampFormat,
  'date' | 'date_long' | 'date_weekday' | 'system_date'
>`},{name:`unknown`}]},description:`How the committed date value is displayed in the text field. Accepts a
named format reused from \`Timestamp\`'s \`format\` vocabulary (so the same
literal renders the same date shape in both components) or a function that
maps the ISO value to a custom display string.

- \`'date_long'\` (default): long-month date, e.g. "March 21, 2026"
- \`'date'\`: short-month date, e.g. "Mar 21, 2026"
- \`'date_weekday'\`: short weekday + date, e.g. "Wed, Mar 21, 2026"
- \`'system_date'\`: ISO 8601 calendar date, e.g. "2026-03-21"
- \`(value: ISODateString) => string\`: fully custom display string

Formatting applies only to the committed value — never to text the user is
actively typing. A custom function's output that \`parseDateInput\` cannot
read back can't be re-committed after an edit; external \`value\` changes
always recompute the display from the ISO value.

@default 'date_long'
@example
\`\`\`
<DateInput label="Ship date" value={date} onChange={setDate} format="date" />
<DateInput
  label="Ship date"
  value={date}
  onChange={setDate}
  format={iso => new Date(iso + 'T00:00').toDateString()}
/>
\`\`\``,defaultValue:{value:`'date_long'`,computed:!1}}},composes:[`Omit`]}})),k=e((()=>{O()}));export{w as n,O as r,k as t};