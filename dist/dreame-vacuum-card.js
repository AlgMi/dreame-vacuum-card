var Ne=globalThis,De=Ne.ShadowRoot&&(Ne.ShadyCSS===void 0||Ne.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,ct=Symbol(),jt=new WeakMap,he=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==ct)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(De&&t===void 0){let i=e!==void 0&&e.length===1;i&&(t=jt.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&jt.set(e,t))}return t}toString(){return this.cssText}},Ft=o=>new he(typeof o=="string"?o:o+"",void 0,ct),E=(o,...t)=>{let e=o.length===1?o[0]:t.reduce((i,n,r)=>i+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+o[r+1],o[0]);return new he(e,o,ct)},Kt=(o,t)=>{if(De)o.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let i=document.createElement("style"),n=Ne.litNonce;n!==void 0&&i.setAttribute("nonce",n),i.textContent=e.cssText,o.appendChild(i)}},lt=De?o=>o:o=>o instanceof CSSStyleSheet?(t=>{let e="";for(let i of t.cssRules)e+=i.cssText;return Ft(e)})(o):o;var{is:ro,defineProperty:so,getOwnPropertyDescriptor:ao,getOwnPropertyNames:co,getOwnPropertySymbols:lo,getPrototypeOf:po}=Object,Le=globalThis,Zt=Le.trustedTypes,mo=Zt?Zt.emptyScript:"",uo=Le.reactiveElementPolyfillSupport,ge=(o,t)=>o,dt={toAttribute(o,t){switch(t){case Boolean:o=o?mo:null;break;case Object:case Array:o=o==null?o:JSON.stringify(o)}return o},fromAttribute(o,t){let e=o;switch(t){case Boolean:e=o!==null;break;case Number:e=o===null?null:Number(o);break;case Object:case Array:try{e=JSON.parse(o)}catch{e=null}}return e}},Wt=(o,t)=>!ro(o,t),Bt={attribute:!0,type:String,converter:dt,reflect:!1,useDefault:!1,hasChanged:Wt};Symbol.metadata??=Symbol("metadata"),Le.litPropertyMetadata??=new WeakMap;var P=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=Bt){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let i=Symbol(),n=this.getPropertyDescriptor(t,i,e);n!==void 0&&so(this.prototype,t,n)}}static getPropertyDescriptor(t,e,i){let{get:n,set:r}=ao(this.prototype,t)??{get(){return this[e]},set(s){this[e]=s}};return{get:n,set(s){let c=n?.call(this);r?.call(this,s),this.requestUpdate(t,c,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Bt}static _$Ei(){if(this.hasOwnProperty(ge("elementProperties")))return;let t=po(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(ge("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(ge("properties"))){let e=this.properties,i=[...co(e),...lo(e)];for(let n of i)this.createProperty(n,e[n])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[i,n]of e)this.elementProperties.set(i,n)}this._$Eh=new Map;for(let[e,i]of this.elementProperties){let n=this._$Eu(e,i);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let i=new Set(t.flat(1/0).reverse());for(let n of i)e.unshift(lt(n))}else t!==void 0&&e.push(lt(t));return e}static _$Eu(t,e){let i=e.attribute;return i===!1?void 0:typeof i=="string"?i:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Kt(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){let i=this.constructor.elementProperties.get(t),n=this.constructor._$Eu(t,i);if(n!==void 0&&i.reflect===!0){let r=(i.converter?.toAttribute!==void 0?i.converter:dt).toAttribute(e,i.type);this._$Em=t,r==null?this.removeAttribute(n):this.setAttribute(n,r),this._$Em=null}}_$AK(t,e){let i=this.constructor,n=i._$Eh.get(t);if(n!==void 0&&this._$Em!==n){let r=i.getPropertyOptions(n),s=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:dt;this._$Em=n;let c=s.fromAttribute(e,r.type);this[n]=c??this._$Ej?.get(n)??c,this._$Em=null}}requestUpdate(t,e,i,n=!1,r){if(t!==void 0){let s=this.constructor;if(n===!1&&(r=this[t]),i??=s.getPropertyOptions(t),!((i.hasChanged??Wt)(r,e)||i.useDefault&&i.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(s._$Eu(t,i))))return;this.C(t,e,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:n,wrapped:r},s){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,s??e??this[t]),r!==!0||s!==void 0)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),n===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[n,r]of this._$Ep)this[n]=r;this._$Ep=void 0}let i=this.constructor.elementProperties;if(i.size>0)for(let[n,r]of i){let{wrapped:s}=r,c=this[n];s!==!0||this._$AL.has(n)||c===void 0||this.C(n,void 0,r,c)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(i=>i.hostUpdate?.()),this.update(e)):this._$EM()}catch(i){throw t=!1,this._$EM(),i}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};P.elementStyles=[],P.shadowRootOptions={mode:"open"},P[ge("elementProperties")]=new Map,P[ge("finalized")]=new Map,uo?.({ReactiveElement:P}),(Le.reactiveElementVersions??=[]).push("2.1.2");var bt=globalThis,Yt=o=>o,Ve=bt.trustedTypes,Xt=Ve?Ve.createPolicy("lit-html",{createHTML:o=>o}):void 0,ii="$lit$",I=`lit$${Math.random().toFixed(9).slice(2)}$`,oi="?"+I,ho=`<${oi}>`,K=document,be=()=>K.createComment(""),_e=o=>o===null||typeof o!="object"&&typeof o!="function",_t=Array.isArray,go=o=>_t(o)||typeof o?.[Symbol.iterator]=="function",pt=`[ 	
\f\r]`,fe=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Gt=/-->/g,Jt=/>/g,j=RegExp(`>|${pt}(?:([^\\s"'>=/]+)(${pt}*=${pt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Qt=/'/g,ei=/"/g,ni=/^(?:script|style|textarea|title)$/i,vt=o=>(t,...e)=>({_$litType$:o,strings:t,values:e}),l=vt(1),x=vt(2),wn=vt(3),Z=Symbol.for("lit-noChange"),m=Symbol.for("lit-nothing"),ti=new WeakMap,F=K.createTreeWalker(K,129);function ri(o,t){if(!_t(o)||!o.hasOwnProperty("raw"))throw Error("invalid template strings array");return Xt!==void 0?Xt.createHTML(t):t}var fo=(o,t)=>{let e=o.length-1,i=[],n,r=t===2?"<svg>":t===3?"<math>":"",s=fe;for(let c=0;c<e;c++){let a=o[c],d,p,u=-1,f=0;for(;f<a.length&&(s.lastIndex=f,p=s.exec(a),p!==null);)f=s.lastIndex,s===fe?p[1]==="!--"?s=Gt:p[1]!==void 0?s=Jt:p[2]!==void 0?(ni.test(p[2])&&(n=RegExp("</"+p[2],"g")),s=j):p[3]!==void 0&&(s=j):s===j?p[0]===">"?(s=n??fe,u=-1):p[1]===void 0?u=-2:(u=s.lastIndex-p[2].length,d=p[1],s=p[3]===void 0?j:p[3]==='"'?ei:Qt):s===ei||s===Qt?s=j:s===Gt||s===Jt?s=fe:(s=j,n=void 0);let g=s===j&&o[c+1].startsWith("/>")?" ":"";r+=s===fe?a+ho:u>=0?(i.push(d),a.slice(0,u)+ii+a.slice(u)+I+g):a+I+(u===-2?c:g)}return[ri(o,r+(o[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),i]},ve=class o{constructor({strings:t,_$litType$:e},i){let n;this.parts=[];let r=0,s=0,c=t.length-1,a=this.parts,[d,p]=fo(t,e);if(this.el=o.createElement(d,i),F.currentNode=this.el.content,e===2||e===3){let u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(n=F.nextNode())!==null&&a.length<c;){if(n.nodeType===1){if(n.hasAttributes())for(let u of n.getAttributeNames())if(u.endsWith(ii)){let f=p[s++],g=n.getAttribute(u).split(I),h=/([.?@])?(.*)/.exec(f);a.push({type:1,index:r,name:h[2],strings:g,ctor:h[1]==="."?ut:h[1]==="?"?ht:h[1]==="@"?gt:ee}),n.removeAttribute(u)}else u.startsWith(I)&&(a.push({type:6,index:r}),n.removeAttribute(u));if(ni.test(n.tagName)){let u=n.textContent.split(I),f=u.length-1;if(f>0){n.textContent=Ve?Ve.emptyScript:"";for(let g=0;g<f;g++)n.append(u[g],be()),F.nextNode(),a.push({type:2,index:++r});n.append(u[f],be())}}}else if(n.nodeType===8)if(n.data===oi)a.push({type:2,index:r});else{let u=-1;for(;(u=n.data.indexOf(I,u+1))!==-1;)a.push({type:7,index:r}),u+=I.length-1}r++}}static createElement(t,e){let i=K.createElement("template");return i.innerHTML=t,i}};function Q(o,t,e=o,i){if(t===Z)return t;let n=i!==void 0?e._$Co?.[i]:e._$Cl,r=_e(t)?void 0:t._$litDirective$;return n?.constructor!==r&&(n?._$AO?.(!1),r===void 0?n=void 0:(n=new r(o),n._$AT(o,e,i)),i!==void 0?(e._$Co??=[])[i]=n:e._$Cl=n),n!==void 0&&(t=Q(o,n._$AS(o,t.values),n,i)),t}var mt=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:i}=this._$AD,n=(t?.creationScope??K).importNode(e,!0);F.currentNode=n;let r=F.nextNode(),s=0,c=0,a=i[0];for(;a!==void 0;){if(s===a.index){let d;a.type===2?d=new ye(r,r.nextSibling,this,t):a.type===1?d=new a.ctor(r,a.name,a.strings,this,t):a.type===6&&(d=new ft(r,this,t)),this._$AV.push(d),a=i[++c]}s!==a?.index&&(r=F.nextNode(),s++)}return F.currentNode=K,n}p(t){let e=0;for(let i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}},ye=class o{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,n){this.type=2,this._$AH=m,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Q(this,t,e),_e(t)?t===m||t==null||t===""?(this._$AH!==m&&this._$AR(),this._$AH=m):t!==this._$AH&&t!==Z&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):go(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==m&&_e(this._$AH)?this._$AA.nextSibling.data=t:this.T(K.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:i}=t,n=typeof i=="number"?this._$AC(t):(i.el===void 0&&(i.el=ve.createElement(ri(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===n)this._$AH.p(e);else{let r=new mt(n,this),s=r.u(this.options);r.p(e),this.T(s),this._$AH=r}}_$AC(t){let e=ti.get(t.strings);return e===void 0&&ti.set(t.strings,e=new ve(t)),e}k(t){_t(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,i,n=0;for(let r of t)n===e.length?e.push(i=new o(this.O(be()),this.O(be()),this,this.options)):i=e[n],i._$AI(r),n++;n<e.length&&(this._$AR(i&&i._$AB.nextSibling,n),e.length=n)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let i=Yt(t).nextSibling;Yt(t).remove(),t=i}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},ee=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,n,r){this.type=1,this._$AH=m,this._$AN=void 0,this.element=t,this.name=e,this._$AM=n,this.options=r,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=m}_$AI(t,e=this,i,n){let r=this.strings,s=!1;if(r===void 0)t=Q(this,t,e,0),s=!_e(t)||t!==this._$AH&&t!==Z,s&&(this._$AH=t);else{let c=t,a,d;for(t=r[0],a=0;a<r.length-1;a++)d=Q(this,c[i+a],e,a),d===Z&&(d=this._$AH[a]),s||=!_e(d)||d!==this._$AH[a],d===m?t=m:t!==m&&(t+=(d??"")+r[a+1]),this._$AH[a]=d}s&&!n&&this.j(t)}j(t){t===m?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},ut=class extends ee{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===m?void 0:t}},ht=class extends ee{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==m)}},gt=class extends ee{constructor(t,e,i,n,r){super(t,e,i,n,r),this.type=5}_$AI(t,e=this){if((t=Q(this,t,e,0)??m)===Z)return;let i=this._$AH,n=t===m&&i!==m||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,r=t!==m&&(i===m||n);n&&this.element.removeEventListener(this.name,this,i),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},ft=class{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){Q(this,t)}};var bo=bt.litHtmlPolyfillSupport;bo?.(ve,ye),(bt.litHtmlVersions??=[]).push("3.3.3");var si=(o,t,e)=>{let i=e?.renderBefore??t,n=i._$litPart$;if(n===void 0){let r=e?.renderBefore??null;i._$litPart$=n=new ye(t.insertBefore(be(),r),r,void 0,e??{})}return n._$AI(o),n};var yt=globalThis,z=class extends P{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=si(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Z}};z._$litElement$=!0,z.finalized=!0,yt.litElementHydrateSupport?.({LitElement:z});var _o=yt.litElementPolyfillSupport;_o?.({LitElement:z});(yt.litElementVersions??=[]).push("4.2.2");var ai=E`
  :host {
    display: block;
    --card-accent: var(--state-vacuum-active-color, var(--teal-color, #009688));
    --tile-color: var(--state-inactive-color, #9e9e9e);
    --radius: var(--ha-card-features-border-radius, var(--ha-border-radius-lg, 12px));
  }
  ha-card {
    height: 100%;
    overflow: hidden;
  }
  .card {
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-3, 12px);
    padding: 0 var(--ha-space-3, 12px) var(--ha-space-3, 12px);
    container-type: inline-size;
    font-family: var(--ha-font-family-body, Roboto, Noto, sans-serif);
    color: var(--primary-text-color);
    -webkit-font-smoothing: antialiased;
  }
  button {
    font: inherit;
    color: inherit;
    background: none;
    border: none;
    margin: 0;
    padding: 0;
    cursor: pointer;
  }
  button:disabled {
    cursor: not-allowed;
  }
  .muted {
    color: var(--secondary-text-color);
  }
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
  }
  [role="button"] {
    cursor: pointer;
    outline: none;
  }
  [role="button"]:focus-visible,
  button:focus-visible {
    outline: 2px solid var(--card-accent);
    outline-offset: 2px;
    border-radius: var(--ha-border-radius-md, 8px);
  }

  /* ---------------------------------------------------------- header (tile) */
  .tile {
    display: flex;
    align-items: center;
    gap: 10px;
    min-height: 64px;
    padding: var(--ha-space-3, 12px) var(--ha-space-1, 4px) 0;
    box-sizing: border-box;
  }
  .tile-main {
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
    gap: 10px;
    border-radius: var(--ha-border-radius-md, 8px);
  }
  .tile-icon {
    position: relative;
    flex: none;
    width: 36px;
    height: 36px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: var(--ha-tile-icon-border-radius, var(--ha-border-radius-pill, 9999px));
    color: var(--tile-color);
    --mdc-icon-size: 24px;
  }
  .tile-icon::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: var(--tile-color);
    opacity: 0.2;
    transition: opacity 180ms ease-in-out;
  }
  .tile-main:hover .tile-icon::before {
    opacity: 0.35;
  }
  .tile-icon > * {
    position: relative;
  }
  .tile-icon .badge {
    position: absolute;
    top: -3px;
    right: -3px;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--error-color, #db4437);
    color: var(--text-primary-color, #fff);
    --mdc-icon-size: 12px;
  }
  .tile-info {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
  }
  .primary,
  .secondary {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .primary {
    font-size: var(--ha-font-size-m, 14px);
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: 20px;
    letter-spacing: 0.1px;
  }
  .secondary {
    font-size: var(--ha-font-size-s, 12px);
    line-height: 16px;
    letter-spacing: 0.4px;
    color: var(--secondary-text-color);
  }
  .battery {
    flex: none;
    display: inline-flex;
    align-items: center;
    gap: 2px;
    height: 32px;
    padding: 0 10px 0 6px;
    border-radius: var(--ha-badge-border-radius, 16px);
    border: var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color, #e0e0e0));
    font-size: var(--ha-font-size-s, 12px);
    font-weight: var(--ha-font-weight-medium, 500);
    font-variant-numeric: tabular-nums;
    --mdc-icon-size: 18px;
  }
  .battery ha-icon {
    color: var(--battery-color, var(--secondary-text-color));
  }

  /* ---------------------------------------------------------- alerts */
  .alerts {
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-2, 8px);
  }
  .alert {
    position: relative;
    display: flex;
    align-items: flex-start;
    gap: var(--ha-space-2, 8px);
    padding: var(--ha-space-3, 12px);
    border-radius: var(--ha-border-radius-lg, 12px);
    overflow: hidden;
    --alert-color: var(--info-color, #039be5);
  }
  .alert::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--alert-color);
    opacity: 0.12;
    pointer-events: none;
  }
  .alert > * {
    position: relative;
  }
  .alert > ha-icon {
    flex: none;
    color: var(--alert-color);
  }
  .alert-text {
    flex: 1;
    min-width: 0;
    font-size: var(--ha-font-size-m, 14px);
    line-height: 20px;
  }
  .alert-title {
    font-weight: var(--ha-font-weight-medium, 500);
  }
  .alert.warning {
    --alert-color: var(--warning-color, #ffa600);
  }
  .alert.error {
    --alert-color: var(--error-color, #db4437);
  }
  .alert .text-button {
    align-self: center;
  }

  /* ---------------------------------------------------------- chips */
  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: var(--ha-space-2, 8px);
  }
  .chip {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: 32px;
    padding: 0 12px 0 8px;
    box-sizing: border-box;
    border-radius: var(--ha-badge-border-radius, 16px);
    border: var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color, #e0e0e0));
    font-size: var(--ha-font-size-s, 12px);
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: 1.2;
    white-space: nowrap;
    color: var(--primary-text-color);
    --mdc-icon-size: 18px;
    overflow: hidden;
  }
  .chip ha-icon {
    color: var(--chip-color, var(--secondary-text-color));
  }
  .chip .label {
    color: var(--secondary-text-color);
    font-weight: var(--ha-font-weight-normal, 400);
  }
  .chip.active,
  .chip[aria-pressed="true"] {
    border-color: var(--card-accent);
    --chip-color: var(--card-accent);
  }
  .chip.active::before,
  .chip[aria-pressed="true"]::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--card-accent);
    opacity: 0.14;
  }
  .chip > * {
    position: relative;
  }
  button.chip:hover {
    background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
  }

  /* ---------------------------------------------------------- map */
  .map-wrap {
    position: relative;
    border-radius: var(--ha-border-radius-lg, 12px);
    overflow: hidden;
  }
  .map-wrap::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--disabled-color, #bdbdbd);
    opacity: 0.12;
    pointer-events: none;
  }
  dreame-card-map {
    width: 100%;
    max-height: 70vh;
  }
  .map-hint {
    position: absolute;
    left: var(--ha-space-2, 8px);
    bottom: var(--ha-space-2, 8px);
    max-width: calc(100% - 16px);
    padding: 4px 10px;
    box-sizing: border-box;
    border-radius: var(--ha-border-radius-pill, 9999px);
    background: var(--card-background-color, #fff);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.18);
    font-size: var(--ha-font-size-s, 12px);
    color: var(--secondary-text-color);
    pointer-events: none;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  /* Controls over the map: they keep the card's height the same in every mode */
  .map-tools {
    position: absolute;
    top: var(--ha-space-2, 8px);
    left: var(--ha-space-2, 8px);
    max-width: calc(100% - 64px);
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .map-rooms {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    display: flex;
    gap: 6px;
    padding: var(--ha-space-2, 8px);
    overflow-x: auto;
    overscroll-behavior-x: contain;
    scrollbar-width: none;
    /* Fade only on the sides that hide chips (see scroll.ts) */
    --fade-start: 0px;
    --fade-end: 0px;
    -webkit-mask-image: linear-gradient(to right, transparent 0, #000 var(--fade-start), #000 calc(100% - var(--fade-end)), transparent 100%);
    mask-image: linear-gradient(to right, transparent 0, #000 var(--fade-start), #000 calc(100% - var(--fade-end)), transparent 100%);
  }
  /* Mouse drag (see scroll.ts): no text selection, a closed hand while dragging */
  .map-rooms {
    user-select: none;
    -webkit-user-select: none;
  }
  .map-rooms[data-dragging],
  .map-rooms[data-dragging] * {
    cursor: grabbing;
  }
  .map-rooms[data-more-start] {
    --fade-start: 32px;
  }
  .map-rooms[data-more-end] {
    --fade-end: 32px;
  }
  .map-rooms::-webkit-scrollbar {
    display: none;
  }
  /* Floor: icon, name (cut when long) and chevron; the native select covers it without popovers */
  .chip.floor {
    /* Of the card, not of the tools row: that one is as wide as its chips */
    max-width: min(200px, 45cqw);
    padding-right: 6px;
    cursor: pointer;
  }
  span.chip.floor {
    padding-right: 12px;
    cursor: default;
  }
  .chip.floor .chip-value {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .chip.floor ha-icon {
    flex: none;
  }
  .chip.floor select {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    margin: 0;
    opacity: 0;
    cursor: pointer;
    font-size: 16px;
  }
  .map-tools .chip,
  .map-rooms .chip {
    flex: none;
    border-color: transparent;
    background: var(--card-background-color, #fff);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.18);
  }
  .map-rooms .chip[aria-pressed="true"],
  .map-rooms .chip[aria-current="true"] {
    background: var(--card-accent);
    color: var(--text-primary-color, #fff);
  }
  .map-rooms .chip[aria-pressed="true"]::before,
  .map-rooms .chip[aria-current="true"]::before {
    display: none;
  }
  .map-rooms .chip.done {
    color: var(--secondary-text-color);
  }
  .map-rooms .chip.done .order {
    background: var(--success-color, #43a047);
    color: var(--text-primary-color, #fff);
  }
  /* Icons inside the badge take its text color, not the chip's grey icon color */
  .chip .order ha-icon {
    color: inherit;
    --mdc-icon-size: 14px;
  }
  /* A badge with an icon is a circle: the side padding is only for two-digit numbers */
  .chip .order.check {
    width: 18px;
    padding: 0;
  }
  /* Title at the start of the order strip; just the icon on narrow cards */
  .strip-label {
    flex: none;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    height: 32px;
    padding: 0 10px 0 8px;
    box-sizing: border-box;
    border-radius: var(--ha-badge-border-radius, 16px);
    background: var(--card-background-color, #fff);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.18);
    font-size: var(--ha-font-size-s, 12px);
    color: var(--secondary-text-color);
    white-space: nowrap;
    --mdc-icon-size: 18px;
  }
  @container (max-width: 420px) {
    .strip-label {
      padding: 0 7px;
    }
    .strip-label span {
      display: none;
    }
  }
  .chip .order {
    flex: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    --mdc-icon-size: 12px;
    min-width: 18px;
    height: 18px;
    padding: 0 4px;
    box-sizing: border-box;
    border-radius: 9px;
    background: var(--card-accent);
    color: var(--text-primary-color, #fff);
    font-size: var(--ha-font-size-xs, 10px);
    line-height: 18px;
    text-align: center;
    font-variant-numeric: tabular-nums;
  }
  .map-rooms .chip[aria-pressed="true"] .order,
  .map-rooms .chip[aria-current="true"] .order {
    background: var(--text-primary-color, #fff);
    color: var(--card-accent);
  }
  .map-placeholder {
    position: relative;
    min-height: 160px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: var(--ha-space-2, 8px);
    padding: var(--ha-space-4, 16px);
    text-align: center;
    color: var(--secondary-text-color);
    font-size: var(--ha-font-size-s, 12px);
    --mdc-icon-size: 32px;
  }
  .map-note {
    font-size: var(--ha-font-size-s, 12px);
    color: var(--secondary-text-color);
  }

  /* ---------------------------------------------------------- segmented modes */
  .segmented {
    position: relative;
    display: flex;
    gap: 4px;
    padding: 4px;
    height: 42px;
    box-sizing: border-box;
    border-radius: var(--radius);
  }
  .segmented::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: var(--disabled-color, #bdbdbd);
    opacity: 0.2;
  }
  .option {
    position: relative;
    flex: 1 1 auto;
    min-width: 0;
    padding: 0 6px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    border-radius: calc(var(--radius) - 4px);
    font-size: var(--ha-font-size-s, 12px);
    font-weight: var(--ha-font-weight-medium, 500);
    color: var(--primary-text-color);
    --mdc-icon-size: 18px;
  }
  .option::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: var(--card-accent);
    opacity: 0;
    transition: opacity 80ms ease-in-out;
  }
  .option:hover::before {
    opacity: 0.2;
  }
  .option[aria-checked="true"] {
    color: var(--text-primary-color, #fff);
  }
  .option[aria-checked="true"]::before {
    opacity: 1;
  }
  .option > * {
    position: relative;
  }
  .option span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  @container (max-width: 420px) {
    .option span {
      display: none;
    }
  }

  /* ---------------------------------------------------------- quick settings */
  .quick {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--ha-space-2, 8px);
  }
  @container (max-width: 280px) {
    .quick {
      grid-template-columns: minmax(0, 1fr);
    }
  }
  .quick-item {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: center;
    min-width: 0;
    height: 48px;
    padding: 0 10px;
    box-sizing: border-box;
    border-radius: var(--radius);
    overflow: hidden;
  }
  .quick-item::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--disabled-color, #bdbdbd);
    opacity: 0.2;
    pointer-events: none;
    transition: opacity 180ms ease-in-out;
  }
  .quick-item:hover::before {
    opacity: 0.3;
  }
  /* One ring, on the tile, and only for keyboard focus */
  .quick-item:has(:focus-visible) {
    box-shadow: 0 0 0 2px var(--card-accent);
  }
  .quick-item > * {
    position: relative;
  }
  .quick-label {
    font-size: var(--ha-font-size-xs, 10px);
    letter-spacing: 0.4px;
    color: var(--secondary-text-color);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .quick-item > .pill {
    position: static;
    max-width: 100%;
    height: 20px;
    padding: 0;
    justify-content: flex-start;
    text-align: start;
  }
  /* The whole tile opens the menu */
  .quick-item > .pill::after {
    content: "";
    position: absolute;
    inset: 0;
  }
  .quick-item > .pill:focus-visible,
  .quick-item > .pill:has(select:focus-visible) {
    outline: none;
    box-shadow: none;
  }
  .quick-item .pill::before {
    display: none;
  }
  .quick-item .pill-value {
    font-size: var(--ha-font-size-m, 14px);
    font-weight: var(--ha-font-weight-medium, 500);
  }
  .quick-item .stepper {
    height: 22px;
    background: none;
    justify-content: space-between;
  }
  .quick-item .stepper::before {
    display: none;
  }
  .quick-item .stepper button {
    width: 28px;
    height: 22px;
  }
  .quick-note {
    grid-column: 1 / -1;
  }

  /* ---------------------------------------------------------- action buttons */
  .actions {
    display: flex;
    gap: var(--ha-space-2, 8px);
  }
  .button {
    position: relative;
    overflow: hidden;
    z-index: 0;
    flex: 1 1 0;
    min-width: 0;
    height: 42px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 0 12px;
    border-radius: var(--radius);
    font-size: var(--ha-font-size-m, 14px);
    font-weight: var(--ha-font-weight-medium, 500);
    color: var(--primary-text-color);
    --mdc-icon-size: 20px;
  }
  .button::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--disabled-color, #bdbdbd);
    opacity: 0.2;
    transition: opacity 180ms ease-in-out;
    pointer-events: none;
    z-index: -1;
  }
  .button:hover:not(:disabled)::before {
    opacity: 0.3;
  }
  .button.primary {
    flex: 2 1 0;
    color: var(--text-primary-color, #fff);
  }
  .button.primary::before {
    background: var(--card-accent);
    opacity: 1;
  }
  .button.primary:hover:not(:disabled)::before {
    opacity: 0.9;
  }
  .button.icon {
    flex: 0 0 42px;
    padding: 0;
  }
  .button:disabled {
    color: var(--disabled-text-color, #bdbdbd);
  }
  .button.primary:disabled {
    color: var(--secondary-text-color);
  }
  .button.primary:disabled::before {
    background: var(--disabled-color, #bdbdbd);
    opacity: 0.35;
  }
  .button span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  /* ---------------------------------------------------------- menu */
  .menu {
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: var(--ha-space-1, 4px);
  }
  @container (max-width: 420px) {
    .menu {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }
  .menu-item {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
    padding: 8px 2px 6px;
    border-radius: var(--radius);
    font-size: var(--ha-font-size-xs, 10px);
    font-weight: var(--ha-font-weight-medium, 500);
    letter-spacing: 0.2px;
    color: var(--secondary-text-color);
    --mdc-icon-size: 22px;
    overflow: hidden;
  }
  .menu-item span {
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .menu-item ha-icon {
    color: var(--primary-text-color);
  }
  .menu-item:hover {
    background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
  }
  .menu-item .dot {
    position: absolute;
    top: 6px;
    right: calc(50% - 18px);
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--warning-color, #ffa600);
  }

  /* ---------------------------------------------------------- dialog */
  dialog {
    width: min(580px, 95vw);
    max-height: min(85vh, 760px);
    padding: 0;
    border: none;
    overflow: hidden;
    border-radius: var(--ha-dialog-border-radius, var(--ha-border-radius-3xl, 24px));
    background: var(--ha-dialog-surface-background, var(--card-background-color, #fff));
    color: var(--primary-text-color);
    box-shadow: var(--ha-box-shadow-l, 0 16px 32px -6px rgba(0, 0, 0, 0.2));
    font-family: var(--ha-font-family-body, Roboto, Noto, sans-serif);
    -webkit-font-smoothing: antialiased;
  }
  /* Sheets with tabs keep one height, so switching tab doesn't make the dialog jump */
  dialog.tabbed {
    height: min(80vh, 720px);
  }
  dialog[open] {
    display: flex;
    flex-direction: column;
    animation: dialog-in var(--ha-animation-duration-normal, 250ms) ease-out;
  }
  dialog::backdrop {
    background: rgba(0, 0, 0, 0.32);
  }
  @keyframes dialog-in {
    from {
      opacity: 0;
      transform: scale(0.96);
    }
  }
  .dialog-header,
  .dialog-tabs {
    flex: none;
  }
  .dialog-header {
    display: flex;
    align-items: center;
    gap: var(--ha-space-2, 8px);
    padding: var(--ha-space-4, 16px) var(--ha-space-4, 16px) var(--ha-space-2, 8px) var(--ha-space-6, 24px);
  }
  /* The 40 px close button doesn't add height to the header: the title alone sets it,
     so the space under the title is the header's own padding */
  .dialog-header .icon-button {
    margin-block: -6px;
  }
  .dialog-title {
    flex: 1;
    margin: 0;
    font-size: var(--ha-font-size-2xl, 24px);
    line-height: 1.2;
    font-weight: var(--ha-font-weight-normal, 400);
  }
  .icon-button {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--secondary-text-color);
    --mdc-icon-size: 24px;
  }
  .icon-button:hover {
    background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
  }
  .dialog-content {
    flex: 1;
    overflow: auto;
    padding: 0 var(--ha-space-6, 24px) var(--ha-space-6, 24px);
    overscroll-behavior: contain;
  }
  .dialog-tabs {
    position: relative;
    display: flex;
    gap: var(--ha-space-1, 4px);
    /* With the header's 8 px, 12 px above the chips and 12 px below, down to the divider */
    padding: var(--ha-space-1, 4px) var(--ha-space-4, 16px) var(--ha-space-3, 12px);
    overflow-x: auto;
    scrollbar-width: none;
    border-bottom: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
  }
  .dialog-tabs .chip {
    flex: none;
  }
  @media (max-width: 870px), (max-height: 500px) {
    dialog {
      width: 100vw;
      max-width: 100vw;
      margin: auto 0 0;
      max-height: 90vh;
      border-radius: var(--ha-border-radius-2xl, 20px) var(--ha-border-radius-2xl, 20px) 0 0;
      padding-bottom: var(--safe-area-inset-bottom, 0px);
    }
    /* Bottom sheet: dvh follows the visible height when the browser bars come and go */
    dialog.tabbed {
      height: 85vh;
      height: 85dvh;
    }
    @keyframes dialog-in {
      from {
        transform: translateY(40px);
        opacity: 0;
      }
    }
  }

  /* ---------------------------------------------------------- sheet content */
  .group,
  .dialog-content > .alert {
    margin-top: var(--ha-space-4, 16px);
  }
  .group-title {
    margin: 0 0 var(--ha-space-1, 4px);
    font-size: var(--ha-font-size-s, 12px);
    font-weight: var(--ha-font-weight-medium, 500);
    letter-spacing: 0.4px;
    text-transform: uppercase;
    color: var(--secondary-text-color);
  }
  .group-rows {
    display: flex;
    flex-direction: column;
  }
  .row {
    display: flex;
    align-items: center;
    gap: var(--ha-space-3, 12px);
    min-height: 48px;
    border-bottom: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
  }
  .group-rows > .row:last-child {
    border-bottom: none;
  }
  .row-head {
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
    gap: var(--ha-space-4, 16px);
    min-height: 40px;
  }
  .row-icon {
    flex: none;
    color: var(--state-icon-color, #44739e);
    --mdc-icon-size: 24px;
  }
  .row-name {
    font-size: var(--ha-font-size-m, 14px);
    line-height: 20px;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .row-value {
    flex: none;
    max-width: 50%;
    text-align: end;
    font-size: var(--ha-font-size-m, 14px);
    color: var(--secondary-text-color);
  }
  .note,
  .empty {
    margin: var(--ha-space-2, 8px) 0;
    font-size: var(--ha-font-size-s, 12px);
    line-height: 16px;
    color: var(--secondary-text-color);
  }

  /* select pill */
  .pill {
    position: relative;
    flex: none;
    max-width: 55%;
    height: 36px;
    display: inline-flex;
    align-items: center;
    gap: 2px;
    padding: 0 6px 0 12px;
    box-sizing: border-box;
    border-radius: var(--ha-border-radius-pill, 9999px);
    overflow: hidden;
    cursor: pointer;
    --mdc-icon-size: 20px;
  }
  .pill::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--disabled-color, #bdbdbd);
    opacity: 0.2;
    pointer-events: none;
  }
  .pill:hover::before {
    opacity: 0.3;
  }
  .pill:focus {
    outline: none;
  }
  .pill:focus-visible,
  .pill:has(select:focus-visible) {
    box-shadow: 0 0 0 2px var(--card-accent);
  }
  .pill > * {
    position: relative;
  }
  .pill-value {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: var(--ha-font-size-s, 12px);
    font-weight: var(--ha-font-weight-medium, 500);
  }
  .pill-chevron {
    flex: none;
    color: var(--secondary-text-color);
  }
  .pill select {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    margin: 0;
    opacity: 0;
    cursor: pointer;
    font-size: 16px;
  }

  /* toggle */
  .toggle {
    position: relative;
    flex: none;
    width: 36px;
    height: 20px;
    border-radius: 10px;
    background: var(--switch-unchecked-track-color, var(--disabled-color, #bdbdbd));
    transition: background 150ms ease-in-out;
  }
  .toggle-thumb {
    position: absolute;
    top: 2px;
    left: 2px;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: var(--switch-unchecked-button-color, var(--card-background-color, #fff));
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
    transition: transform 150ms ease-in-out;
  }
  .toggle.on {
    background: var(--switch-checked-track-color, var(--card-accent));
  }
  .toggle.on .toggle-thumb {
    transform: translateX(16px);
    background: var(--switch-checked-button-color, var(--text-primary-color, #fff));
  }

  /* stepper and slider */
  .stepper {
    position: relative;
    flex: none;
    display: flex;
    align-items: center;
    gap: 2px;
    height: 36px;
    border-radius: var(--ha-border-radius-pill, 9999px);
    overflow: hidden;
  }
  .stepper::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--disabled-color, #bdbdbd);
    opacity: 0.2;
    pointer-events: none;
  }
  .stepper > * {
    position: relative;
  }
  .stepper button {
    width: 36px;
    height: 36px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    --mdc-icon-size: 18px;
  }
  .stepper button:hover:not(:disabled) {
    background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
  }
  .stepper button:disabled {
    color: var(--disabled-text-color, #bdbdbd);
  }
  .stepper-value {
    min-width: 40px;
    text-align: center;
    font-size: var(--ha-font-size-m, 14px);
    font-weight: var(--ha-font-weight-medium, 500);
    font-variant-numeric: tabular-nums;
  }
  .slider {
    flex: 0 1 220px;
    display: flex;
    align-items: center;
    gap: var(--ha-space-2, 8px);
  }
  .slider input {
    flex: 1;
    min-width: 80px;
    accent-color: var(--card-accent);
  }
  .slider-value {
    min-width: 44px;
    text-align: end;
    font-size: var(--ha-font-size-s, 12px);
    color: var(--secondary-text-color);
    font-variant-numeric: tabular-nums;
  }
  .time {
    font: inherit;
    font-size: 16px;
    color: var(--primary-text-color);
    background: color-mix(in srgb, var(--disabled-color, #bdbdbd) 20%, transparent);
    border: none;
    border-radius: var(--ha-border-radius-md, 8px);
    padding: 6px 8px;
    color-scheme: light dark;
  }

  /* text buttons */
  .text-button {
    flex: none;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    min-height: 36px;
    min-width: 36px;
    justify-content: center;
    padding: 0 10px;
    border-radius: var(--ha-border-radius-pill, 9999px);
    font-size: var(--ha-font-size-s, 12px);
    font-weight: var(--ha-font-weight-medium, 500);
    color: var(--card-accent);
    --mdc-icon-size: 18px;
  }
  .text-button:hover {
    background: color-mix(in srgb, var(--card-accent) 12%, transparent);
  }
  a.text-button {
    text-decoration: none;
  }
  .text-button.strong {
    background: var(--card-accent);
    color: var(--text-primary-color, #fff);
  }
  .confirm,
  .confirm-line {
    display: flex;
    align-items: center;
    gap: var(--ha-space-1, 4px);
  }
  .confirm-line {
    flex-wrap: wrap;
    font-size: var(--ha-font-size-s, 12px);
  }
  .confirm-line span {
    flex: 1;
  }

  /* progress bar */
  .bar {
    position: relative;
    height: 8px;
    border-radius: 4px;
    overflow: hidden;
    --bar-color: var(--card-accent);
  }
  .bar::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--bar-color);
    opacity: 0.2;
  }
  .bar-fill {
    position: relative;
    height: 100%;
    border-radius: inherit;
    background: var(--bar-color);
  }
  .bar.warning {
    --bar-color: var(--warning-color, #ffa600);
  }
  .bar.error {
    --bar-color: var(--error-color, #db4437);
  }
  .progress-row {
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-1, 4px);
    font-size: var(--ha-font-size-s, 12px);
  }

  /* station action tiles */
  .action-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
    gap: var(--ha-space-2, 8px);
    margin-top: var(--ha-space-1, 4px);
  }
  .action-tile {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 6px;
    min-height: 72px;
    padding: 10px 12px;
    box-sizing: border-box;
    border-radius: var(--radius);
    text-align: start;
    font-size: var(--ha-font-size-s, 12px);
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: 16px;
    overflow: hidden;
    --mdc-icon-size: 22px;
  }
  .action-tile::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--disabled-color, #bdbdbd);
    opacity: 0.2;
    transition: opacity 180ms ease-in-out;
  }
  .action-tile:hover::before {
    opacity: 0.3;
  }
  .action-tile > * {
    position: relative;
  }
  .action-tile ha-state-icon {
    color: var(--card-accent);
  }

  /* maintenance: summary, ring gauges and consumable tiles */
  .ring {
    position: relative;
    flex: none;
    --tone: var(--success-color, #43a047);
  }
  .ring.warning {
    --tone: var(--warning-color, #ffa600);
  }
  .ring.error {
    --tone: var(--error-color, #db4437);
  }
  .ring svg {
    display: block;
    width: 100%;
    height: 100%;
  }
  .ring-track {
    fill: none;
    stroke: var(--tone);
    stroke-opacity: 0.18;
  }
  .ring-value {
    fill: none;
    stroke: var(--tone);
    stroke-linecap: round;
  }
  .ring-inner {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--tone);
    --mdc-icon-size: 22px;
  }
  .mt-summary {
    position: relative;
    display: flex;
    align-items: center;
    gap: var(--ha-space-4, 16px);
    margin-top: var(--ha-space-3, 12px);
    padding: var(--ha-space-4, 16px);
    border-radius: var(--ha-border-radius-lg, 12px);
    overflow: hidden;
    --tone: var(--success-color, #43a047);
  }
  .mt-summary.warning {
    --tone: var(--warning-color, #ffa600);
  }
  .mt-summary.error {
    --tone: var(--error-color, #db4437);
  }
  .mt-summary::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--tone);
    opacity: 0.1;
    pointer-events: none;
  }
  .mt-summary > * {
    position: relative;
  }
  .mt-summary-pct {
    font-size: var(--ha-font-size-xl, 20px);
    font-weight: var(--ha-font-weight-medium, 500);
    font-variant-numeric: tabular-nums;
    color: var(--primary-text-color);
  }
  .mt-summary-pct small {
    font-size: var(--ha-font-size-xs, 10px);
    color: var(--secondary-text-color);
  }
  .mt-summary-text {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    font-size: var(--ha-font-size-s, 12px);
    line-height: 16px;
  }
  .mt-summary-title {
    font-size: var(--ha-font-size-l, 16px);
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: 22px;
  }
  .mt-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--ha-space-2, 8px);
    margin-top: var(--ha-space-2, 8px);
  }
  .mt-tile {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-2, 8px);
    padding: var(--ha-space-3, 12px);
    border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
    border-radius: var(--radius);
    overflow: hidden;
  }
  /* Worn parts stand out with a light tint of their tone */
  .mt-tile.warning::before,
  .mt-tile.error::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--warning-color, #ffa600);
    opacity: 0.08;
    pointer-events: none;
  }
  .mt-tile.error::before {
    background: var(--error-color, #db4437);
  }
  .mt-tile > * {
    position: relative;
  }
  .mt-tile-head {
    display: flex;
    align-items: center;
    gap: var(--ha-space-3, 12px);
    border-radius: var(--ha-border-radius-md, 8px);
  }
  .mt-tile-text {
    display: flex;
    flex-direction: column;
    min-width: 0;
    font-size: var(--ha-font-size-s, 12px);
    line-height: 16px;
  }
  /* Long names ("Onboard dirty water tank") take two lines rather than an ellipsis */
  .mt-name {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    font-size: var(--ha-font-size-m, 14px);
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: 20px;
  }
  .mt-pct {
    font-size: var(--ha-font-size-l, 16px);
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: 22px;
    font-variant-numeric: tabular-nums;
  }
  .mt-reset {
    align-self: flex-end;
  }
  .mt-confirm {
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-1, 4px);
    font-size: var(--ha-font-size-s, 12px);
  }
  .mt-confirm .confirm {
    justify-content: flex-end;
  }
  /* Percentage above the time left on tiles; side by side in the phone list */
  .mt-meta {
    display: flex;
    flex-direction: column;
  }
  /* Phones: one grouped list with dividers. Each row has a small ring, the name on one
     line, "33% · 10 h left" below it and an icon-only reset button; the confirm
     appears under the row. */
  @media (max-width: 480px) {
    .mt-summary {
      gap: var(--ha-space-3, 12px);
      padding: var(--ha-space-3, 12px);
    }
    .mt-summary .ring {
      width: 56px !important;
      height: 56px !important;
    }
    .mt-summary-pct {
      font-size: var(--ha-font-size-l, 16px);
    }
    .mt-summary-title {
      font-size: var(--ha-font-size-m, 14px);
      line-height: 20px;
    }
    .mt-grid {
      grid-template-columns: minmax(0, 1fr);
      gap: 0;
      border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
      border-radius: var(--radius);
      overflow: hidden;
    }
    .mt-tile {
      flex-direction: row;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--ha-space-2, 8px);
      padding: var(--ha-space-2, 8px) var(--ha-space-1, 4px) var(--ha-space-2, 8px) var(--ha-space-3, 12px);
      border: none;
      border-radius: 0;
    }
    .mt-tile + .mt-tile {
      border-top: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
    }
    .mt-tile-head {
      flex: 1;
      min-width: 0;
    }
    .mt-tile .ring {
      width: 40px !important;
      height: 40px !important;
      --mdc-icon-size: 18px;
    }
    .mt-tile .ring-inner {
      --mdc-icon-size: 18px;
    }
    .mt-name {
      -webkit-line-clamp: 1;
    }
    .mt-meta {
      flex-direction: row;
      align-items: baseline;
      gap: var(--ha-space-1, 4px);
      white-space: nowrap;
    }
    .mt-pct {
      font-size: var(--ha-font-size-s, 12px);
      line-height: 16px;
      color: var(--primary-text-color);
    }
    .mt-meta .mt-time::before {
      content: "· ";
    }
    .mt-reset {
      align-self: center;
      min-width: 40px;
      min-height: 40px;
      padding: 0;
    }
    .mt-reset-label {
      display: none;
    }
    .mt-confirm {
      flex-basis: 100%;
      padding-right: var(--ha-space-2, 8px);
    }
  }

  /* rooms */
  .room-list {
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-2, 8px);
    margin-top: var(--ha-space-3, 12px);
  }
  .room-card {
    border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
    border-radius: var(--radius);
    padding: 0 var(--ha-space-3, 12px);
  }
  .room-head {
    display: flex;
    align-items: center;
    gap: var(--ha-space-3, 12px);
    min-height: 52px;
  }
  .room-dot {
    position: relative;
    flex: none;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--room-color);
    --mdc-icon-size: 18px;
  }
  .room-dot::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: var(--room-color);
    opacity: 0.2;
  }
  .room-dot > * {
    position: relative;
  }
  .room-name {
    flex: 1;
    min-width: 0;
    font-size: var(--ha-font-size-m, 14px);
    font-weight: var(--ha-font-weight-medium, 500);
  }
  .order-badge {
    flex: none;
    min-width: 22px;
    height: 22px;
    padding: 0 6px;
    box-sizing: border-box;
    border-radius: 11px;
    background: color-mix(in srgb, var(--disabled-color, #bdbdbd) 35%, transparent);
    font-size: var(--ha-font-size-s, 12px);
    line-height: 22px;
    text-align: center;
    font-variant-numeric: tabular-nums;
  }
  .chevron {
    flex: none;
    color: var(--secondary-text-color);
    transition: transform 150ms ease-in-out;
  }
  .room-card.open .chevron {
    transform: rotate(180deg);
  }
  .room-card .group-rows {
    border-top: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
  }

  /* remote control pad: four directions around stop, like a game pad */
  .dpad {
    position: relative;
    display: grid;
    grid-template-columns: repeat(3, 64px);
    grid-template-rows: repeat(3, 64px);
    gap: var(--ha-space-2, 8px);
    justify-content: center;
    margin: var(--ha-space-4, 16px) auto;
    padding: var(--ha-space-3, 12px);
    width: max-content;
    border-radius: 50%;
    outline: none;
  }
  .dpad::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: var(--disabled-color, #bdbdbd);
    opacity: 0.15;
  }
  .dpad:focus-visible {
    box-shadow: 0 0 0 2px var(--card-accent);
  }
  .dpad > * {
    position: relative;
  }
  .dpad-btn,
  .dpad-stop {
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    touch-action: none;
    user-select: none;
    -webkit-user-select: none;
    -webkit-touch-callout: none;
    --mdc-icon-size: 28px;
  }
  .dpad-btn {
    background: var(--card-background-color, #fff);
    color: var(--primary-text-color);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.18);
  }
  .dpad-btn.active {
    background: var(--card-accent);
    color: var(--text-primary-color, #fff);
  }
  .dpad-btn.forward {
    grid-area: 1 / 2;
  }
  .dpad-btn.left {
    grid-area: 2 / 1;
  }
  .dpad-stop {
    grid-area: 2 / 2;
    background: color-mix(in srgb, var(--error-color, #db4437) 14%, transparent);
    color: var(--error-color, #db4437);
  }
  .dpad-btn.right {
    grid-area: 2 / 3;
  }
  .dpad-btn.back {
    grid-area: 3 / 2;
  }
  .edit-panel {
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-1, 4px);
    margin: var(--ha-space-2, 8px) 0;
  }
  .edit-row {
    display: flex;
    align-items: center;
    gap: var(--ha-space-2, 8px);
    min-height: 40px;
  }
  .edit-row > span {
    flex: 1;
  }
  .edit-input {
    flex: 1;
    min-width: 0;
    padding: 8px 10px;
    border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
    border-radius: 8px;
    background: transparent;
    color: var(--primary-text-color);
    font: inherit;
  }
  .remote-toggle {
    width: 100%;
    margin-bottom: var(--ha-space-3, 12px);
  }
  .live-view {
    border-radius: var(--ha-card-border-radius, 12px);
    overflow: hidden;
    background: #000;
    min-height: 120px;
    margin-bottom: var(--ha-space-3, 12px);
  }
  .dpad-btn:disabled,
  .dpad-stop:disabled {
    opacity: 0.4;
  }
  .remote-row {
    display: flex;
    justify-content: center;
    gap: var(--ha-space-2, 8px);
  }

  /* history */
  .runs {
    display: flex;
    flex-direction: column;
  }
  .run {
    border-bottom: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
    padding: var(--ha-space-2, 8px) 0;
  }
  .run:last-child {
    border-bottom: none;
  }
  .run-head {
    display: flex;
    align-items: center;
    gap: var(--ha-space-3, 12px);
  }
  .run-icon {
    flex: none;
    --mdc-icon-size: 22px;
  }
  .run-icon.ok {
    color: var(--success-color, #43a047);
  }
  .run-icon.ko {
    color: var(--warning-color, #ffa600);
  }
  .run-text {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    font-size: var(--ha-font-size-s, 12px);
    line-height: 16px;
  }
  .run-date {
    font-size: var(--ha-font-size-m, 14px);
    line-height: 20px;
  }
  .run-map {
    display: block;
    width: 100%;
    margin-top: var(--ha-space-2, 8px);
    border-radius: var(--ha-border-radius-md, 8px);
    background: color-mix(in srgb, var(--disabled-color, #bdbdbd) 15%, transparent);
  }
  .obstacles {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
    gap: var(--ha-space-2, 8px);
    margin-top: var(--ha-space-1, 4px);
  }
  .obstacle {
    margin: 0;
    border-radius: var(--radius);
    overflow: hidden;
    border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
  }
  .obstacle img,
  .obstacle-ph {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    background: color-mix(in srgb, var(--disabled-color, #bdbdbd) 20%, transparent);
    color: var(--secondary-text-color);
  }
  .obstacle figcaption {
    display: flex;
    flex-direction: column;
    padding: 6px 8px;
    font-size: var(--ha-font-size-s, 12px);
    line-height: 16px;
  }

  @media (prefers-reduced-motion: reduce) {
    * {
      animation-duration: 1ms !important;
      transition-duration: 1ms !important;
    }
  }
`,Ue=E`
  /* ---------------------------------------------------------- option menu (like Home Assistant's menus) */
  .select-menu {
    position: fixed;
    inset: auto;
    margin: 0;
    padding: var(--ha-space-2, 8px) 0;
    box-sizing: border-box;
    min-width: 200px;
    border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
    border-radius: var(--ha-border-radius-lg, 12px);
    background: var(--card-background-color, #fff);
    color: var(--primary-text-color);
    box-shadow: var(--ha-box-shadow-m, 0 2px 6px rgba(0, 0, 0, 0.12), 0 8px 24px rgba(0, 0, 0, 0.16));
    overflow-y: auto;
    overscroll-behavior: contain;
    font-family: var(--ha-font-family-body, Roboto, Noto, sans-serif);
    -webkit-font-smoothing: antialiased;
  }
  /* Obstacle panel: same surface as the menus, photo on top */
  .obstacle-pop {
    position: fixed;
    inset: auto;
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
    border-radius: var(--ha-border-radius-lg, 12px);
    background: var(--card-background-color, #fff);
    color: var(--primary-text-color);
    box-shadow: var(--ha-box-shadow-m, 0 2px 6px rgba(0, 0, 0, 0.12), 0 8px 24px rgba(0, 0, 0, 0.16));
    overflow: hidden;
    font-family: var(--ha-font-family-body, Roboto, Noto, sans-serif);
  }
  .obstacle-pop:popover-open {
    animation: menu-in var(--ha-animation-duration-fast, 150ms) ease-out;
  }
  .obstacle-photo {
    display: block;
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    background: color-mix(in srgb, var(--disabled-color, #bdbdbd) 20%, transparent);
  }
  .obstacle-photo.none {
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--secondary-text-color);
    --mdc-icon-size: 32px;
  }
  .obstacle-info {
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: var(--ha-space-3, 12px);
    font-size: var(--ha-font-size-s, 12px);
    line-height: 16px;
  }
  .obstacle-info strong {
    font-size: var(--ha-font-size-m, 14px);
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: 20px;
  }
  .select-menu:popover-open {
    animation: menu-in var(--ha-animation-duration-fast, 150ms) ease-out;
  }
  @keyframes menu-in {
    from {
      opacity: 0;
      transform: translateY(-4px);
    }
  }
  .menu-option {
    display: flex;
    align-items: center;
    gap: var(--ha-space-3, 12px);
    width: 100%;
    min-height: 48px;
    padding: 0 var(--ha-space-4, 16px) 0 var(--ha-space-3, 12px);
    box-sizing: border-box;
    text-align: start;
    font-size: var(--ha-font-size-m, 14px);
    line-height: 20px;
    color: var(--primary-text-color);
    --mdc-icon-size: 20px;
  }
  .menu-option:hover {
    background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
  }
  .menu-option:focus-visible {
    outline: none;
    border-radius: 0;
    background: color-mix(in srgb, var(--primary-text-color) 10%, transparent);
  }
  .menu-option[aria-selected="true"] {
    color: var(--card-accent);
    font-weight: var(--ha-font-weight-medium, 500);
    background: color-mix(in srgb, var(--card-accent) 12%, transparent);
  }
  .menu-check {
    flex: none;
    visibility: hidden;
  }
  .menu-option[aria-selected="true"] .menu-check {
    visibility: visible;
  }
`;var xt={"mode.all":"Whole home","mode.rooms":"Rooms","mode.zone":"Zone","mode.spot":"Spot","mode.goto":"Go to","hint.all":"Cleans every room with the current settings","hint.rooms":"Tap the rooms to clean, in order","hint.zone":"Drag on the map to draw a zone","hint.zone_edit":"Drag a zone to move it, its corner to resize it","hint.spot":"Tap the spot to clean","hint.goto":"Tap where the robot should go","action.start":"Start","action.pause":"Pause","action.resume":"Resume","action.stop":"Stop","action.dock":"Dock","action.locate":"Locate","action.clean_rooms":"Clean {n} rooms","action.clean_room":"Clean 1 room","action.clean_zones":"Clean {n} zones","action.clean_zone":"Clean 1 zone","action.clean_spot":"Clean spot","action.go_here":"Go here","action.clear":"Clear","action.passes":"Passes","map.zoom_in":"Zoom in","map.zoom_out":"Zoom out","map.fit":"Fit map","map.loading":"Loading map","map.unavailable":"Map not available","map.static_hint":"Enable the Current map data camera for the interactive map","map.delete_zone":"Delete zone","map.edit_zone":"Resize zone (arrow keys, Shift + arrows to move)","map.max_zones":"Up to {n} zones","status.battery":"Battery","status.progress":"Progress","status.area":"Area","status.time":"Time","status.room":"Room","status.drying":"Drying","status.last_run":"Last cleaning","status.offline":"The robot is offline","sheet.cleaning":"Cleaning","sheet.rooms":"Rooms","sheet.station":"Station","sheet.maintenance":"Maintenance","sheet.settings":"Settings","sheet.history":"History","sheet.remote":"Remote control","remote.hint":"Hold an arrow to move the robot, let go to stop it.","remote.forward":"Forward","remote.back":"Back","remote.left":"Turn left","remote.right":"Turn right","remote.stop":"Stop","remote.fast":"Fast","remote.begin":"Start","remote.end":"Stop","remote.sound":"Robot sound","remote.talk":"Talk through the robot","remote.recording":"Recording: tap again to send","remote.played":"Played on the robot","remote.no_sound":"No sound from the robot","remote.not_played":"The robot did not play it","remote.https":"Talk needs the https address","remote.no_mic":"The microphone is not allowed","edit.merge":"Merge","edit.split":"Split","edit.merge_rooms":"Merge rooms","edit.split_room":"Split room","edit.confirm":"Tap again to change the map","edit.hint_merge":"Tap two neighbouring rooms","edit.hint_split":"Tap the room to split","edit.hint_line":"Drag a line across the room","edit.rooms":"Edit map","edit.group_rooms":"Rooms","edit.group_zones":"Zones","edit.group_carpets":"Carpets","edit.group_map":"Map","edit.nogo":"No-go","edit.nomop":"No-mop","edit.wall":"Wall","edit.save_zones":"Save zones","edit.save_carpets":"Save carpets","edit.hint_nogo":"Drag to draw a no-go zone, or drag one to move it","edit.hint_nomop":"Drag to draw a no-mop zone, or drag one to move it","edit.hint_wall":"Drag to draw a wall, or tap one to pick it","edit.hint_carpet":"Drag to add a carpet, or tap a detected one to ignore it","edit.hint_locked":"Editing is locked while the robot is running","edit.carpet_warning":"Carpets you added keep their shape, but their carpet type may reset","edit.delete_wall":"Delete wall","edit.new_map":"A new map is waiting","edit.save_map":"Save","edit.discard_map":"Discard","edit.replace_map":"Replace current map","edit.rename":"Rename","edit.backup_hint":"Save a restore point of this map","edit.backup":"Back up","edit.restore_points":"Restore points","edit.restore":"Restore","edit.no_backups":"No restore points yet","edit.delete_map":"Delete this map","edit.done":"Close","sheet.close":"Close","group.mode":"Mode","group.suction":"Vacuuming","group.mopping":"Mopping","group.route":"Route","group.carpets":"Carpets","group.station_status":"Status","group.station_actions":"Actions","group.mop_washing":"Mop washing","group.drying":"Drying","group.emptying":"Emptying and water","group.obstacles":"Obstacles and AI","group.charging":"Charging","group.dnd":"Do not disturb","group.voice":"Voice and lights","group.map":"Map","group.system":"System","group.other":"Other","group.diagnostics":"Diagnostics","group.consumables":"Consumables","group.totals":"Totals","group.order":"Cleaning order","group.room_settings":"Room settings","group.shortcuts":"Shortcuts","group.schedule":"Schedule","group.runs":"Recent cleanings","group.obstacle_photos":"Obstacles","consumable.main_brush":"Main brush","consumable.side_brush":"Side brush","consumable.filter":"Filter","consumable.mop_pad":"Mop roller","consumable.sensor_dirty":"Sensors","consumable.wheel_dirty":"Wheel","consumable.water_outlet_filter_dirty":"Water outlet filter","consumable.onboard_dirty_water_tank":"Onboard dirty water tank","consumable.reset":"Reset","consumable.reset_name":"Reset {name}","consumable.confirm":"Reset {name}?","consumable.left":"{h} left","maint.all_good":"Everything in order","maint.replace_one":"Replace soon: {name}","maint.due_many":"{n} parts to replace soon","maint.next":"Next: {name}","maint.hours":"{n} h","maint.days":"about {n} days","rooms.customize":"Per-room settings","rooms.customize_off":"Turn on per-room settings to change mode, suction and water for each room.","rooms.hidden":"Hidden","rooms.order":"Order","rooms.none":"No rooms on this map","history.empty":"No cleanings yet","history.completed":"Completed","history.interrupted":"Interrupted","history.show_map":"Show map","history.hide_map":"Hide map","common.cancel":"Cancel","common.confirm":"Confirm","common.on":"On","common.off":"Off","common.none":"None","common.read_only":"Read only","common.more_info":"More information","error.no_device":"Pick your robot in the card editor","error.not_found":"No Dreame robot found for this device","error.service":"Action failed: {msg}","editor.device_id":"Robot","editor.name":"Name","editor.icon":"Icon","editor.color":"Color","editor.modes":"Cleaning modes","editor.default_mode":"Default mode","editor.rotate":"Extra map rotation","editor.map_height":"Map height (px, 0 = automatic)","editor.live_camera":"Live video camera (remote control)","editor.show_path":"Show cleaning path","editor.show_restrictions":"Show no-go zones and walls","editor.show_room_labels":"Show room names","editor.show_furniture":"Show furniture and carpets","editor.show_obstacles":"Show obstacles","editor.map_style":"Map style","editor.map_style_vector":"Drawn by the card (interactive, map editor)","editor.map_style_image":"The integration's map picture","editor.setting":"Setting","editor.station_actions":"Buttons","editor.station_actions_helper":"With none checked, the first four the robot has are shown.","group.about":"About","about.version":"Card version","about.debug":"Debug info for a bug report","about.download":"Download","about.copy":"Copy","about.copied":"Debug info copied","about.report":"Report a problem","about.debug_note":"The debug info lists the robot's entities, states and settings, without tokens, IP and MAC addresses, emails or serial numbers. It includes room names and their positions on the map: check it before attaching it to a report.","obstacle.unknown":"Obstacle","obstacle.confidence":"{n}% confidence","obstacle.ignored":"Ignored, the robot cleans over it","editor.hide":"Hidden sections","editor.map_options":"Map","editor.section.header":"Header","editor.section.alerts":"Alerts","editor.section.status":"Status chips","editor.section.map":"Map","editor.section.modes":"Mode selector","editor.section.quick":"Quick settings","editor.section.actions":"Buttons","editor.section.menu":"Menu"},vo={"mode.all":"Tutta la casa","mode.rooms":"Stanze","mode.zone":"Zona","mode.spot":"Punto","mode.goto":"Vai a","hint.all":"Pulisce tutte le stanze con le impostazioni attuali","hint.rooms":"Tocca le stanze da pulire, nell'ordine","hint.zone":"Trascina sulla mappa per disegnare una zona","hint.zone_edit":"Trascina una zona per spostarla, l'angolo per ridimensionarla","hint.spot":"Tocca il punto da pulire","hint.goto":"Tocca dove deve andare il robot","action.start":"Avvia","action.pause":"Pausa","action.resume":"Riprendi","action.stop":"Stop","action.dock":"Base","action.locate":"Localizza","action.clean_rooms":"Pulisci {n} stanze","action.clean_room":"Pulisci 1 stanza","action.clean_zones":"Pulisci {n} zone","action.clean_zone":"Pulisci 1 zona","action.clean_spot":"Pulisci qui","action.go_here":"Vai qui","action.clear":"Annulla selezione","action.passes":"Passaggi","map.zoom_in":"Ingrandisci","map.zoom_out":"Riduci","map.fit":"Adatta la mappa","map.loading":"Caricamento mappa","map.unavailable":"Mappa non disponibile","map.static_hint":"Attiva la camera Dati mappa attuale per la mappa interattiva","map.delete_zone":"Elimina zona","map.edit_zone":"Ridimensiona la zona (frecce, Maiusc + frecce per spostarla)","map.max_zones":"Al massimo {n} zone","status.battery":"Batteria","status.progress":"Avanzamento","status.area":"Area","status.time":"Tempo","status.room":"Stanza","status.drying":"Asciugatura","status.last_run":"Ultima pulizia","status.offline":"Il robot non \xE8 raggiungibile","sheet.cleaning":"Pulizia","sheet.rooms":"Stanze","sheet.station":"Stazione","sheet.maintenance":"Manutenzione","sheet.settings":"Impostazioni","sheet.history":"Cronologia","sheet.remote":"Telecomando","remote.hint":"Tieni premuta una freccia per muovere il robot, lasciala per fermarlo.","remote.forward":"Avanti","remote.back":"Indietro","remote.left":"Ruota a sinistra","remote.right":"Ruota a destra","remote.stop":"Ferma","remote.fast":"Veloce","remote.begin":"Avvia","remote.end":"Termina","remote.sound":"Audio del robot","remote.talk":"Parla tramite il robot","remote.recording":"Registrazione: tocca di nuovo per inviare","remote.played":"Riprodotto dal robot","remote.no_sound":"Nessun audio dal robot","remote.not_played":"Il robot non l'ha riprodotto","remote.https":"Per parlare serve l'indirizzo https","remote.no_mic":"Il microfono non \xE8 consentito","edit.merge":"Unisci","edit.split":"Dividi","edit.merge_rooms":"Unisci stanze","edit.split_room":"Dividi stanza","edit.confirm":"Tocca di nuovo per modificare la mappa","edit.hint_merge":"Tocca due stanze vicine","edit.hint_split":"Tocca la stanza da dividere","edit.hint_line":"Trascina una linea attraverso la stanza","edit.rooms":"Modifica mappa","edit.group_rooms":"Stanze","edit.group_zones":"Zone","edit.group_carpets":"Tappeti","edit.group_map":"Mappa","edit.nogo":"Vietata","edit.nomop":"No lavaggio","edit.wall":"Muro","edit.save_zones":"Salva zone","edit.save_carpets":"Salva tappeti","edit.hint_nogo":"Trascina per disegnare una zona vietata, o trascinane una per spostarla","edit.hint_nomop":"Trascina per disegnare una zona senza lavaggio, o trascinane una per spostarla","edit.hint_wall":"Trascina per disegnare un muro, o toccane uno per selezionarlo","edit.hint_carpet":"Trascina per aggiungere un tappeto, o tocca uno rilevato per ignorarlo","edit.hint_locked":"Modifica bloccata mentre il robot \xE8 in funzione","edit.carpet_warning":"I tappeti aggiunti mantengono la forma, ma il tipo pu\xF2 essere reimpostato","edit.delete_wall":"Elimina muro","edit.new_map":"Una nuova mappa \xE8 in attesa","edit.save_map":"Salva","edit.discard_map":"Scarta","edit.replace_map":"Sostituisci la mappa attuale","edit.rename":"Rinomina","edit.backup_hint":"Salva un punto di ripristino di questa mappa","edit.backup":"Backup","edit.restore_points":"Punti di ripristino","edit.restore":"Ripristina","edit.no_backups":"Nessun punto di ripristino","edit.delete_map":"Elimina questa mappa","edit.done":"Chiudi","sheet.close":"Chiudi","group.mode":"Modalit\xE0","group.suction":"Aspirazione","group.mopping":"Lavaggio pavimenti","group.route":"Percorso","group.carpets":"Tappeti","group.station_status":"Stato","group.station_actions":"Azioni","group.mop_washing":"Lavaggio del rullo","group.drying":"Asciugatura","group.emptying":"Svuotamento e acqua","group.obstacles":"Ostacoli e AI","group.charging":"Ricarica","group.dnd":"Non disturbare","group.voice":"Voce e luci","group.map":"Mappa","group.system":"Sistema","group.other":"Altro","group.diagnostics":"Diagnostica","group.consumables":"Materiali di consumo","group.totals":"Totali","group.order":"Ordine di pulizia","group.room_settings":"Impostazioni della stanza","group.shortcuts":"Scorciatoie","group.schedule":"Programmazione","group.runs":"Pulizie recenti","group.obstacle_photos":"Ostacoli","consumable.main_brush":"Spazzola principale","consumable.side_brush":"Spazzola laterale","consumable.filter":"Filtro","consumable.mop_pad":"Rullo lavante","consumable.sensor_dirty":"Sensori","consumable.wheel_dirty":"Ruota","consumable.water_outlet_filter_dirty":"Filtro uscita acqua","consumable.onboard_dirty_water_tank":"Serbatoio acqua sporca a bordo","consumable.reset":"Azzera","consumable.reset_name":"Azzera {name}","consumable.confirm":"Azzerare {name}?","consumable.left":"{h} rimanenti","maint.all_good":"Tutto in ordine","maint.replace_one":"Da sostituire: {name}","maint.due_many":"{n} pezzi da sostituire presto","maint.next":"Il prossimo: {name}","maint.hours":"{n} h","maint.days":"circa {n} giorni","rooms.customize":"Impostazioni per stanza","rooms.customize_off":"Attiva le impostazioni per stanza per scegliere modalit\xE0, aspirazione e acqua di ogni stanza.","rooms.hidden":"Nascosta","rooms.order":"Ordine","rooms.none":"Nessuna stanza in questa mappa","history.empty":"Ancora nessuna pulizia","history.completed":"Completata","history.interrupted":"Interrotta","history.show_map":"Mostra la mappa","history.hide_map":"Nascondi la mappa","common.cancel":"Annulla","common.confirm":"Conferma","common.on":"Acceso","common.off":"Spento","common.none":"Nessuno","common.read_only":"Sola lettura","common.more_info":"Altre informazioni","error.no_device":"Scegli il robot nell'editor della card","error.not_found":"Nessun robot Dreame trovato per questo dispositivo","error.service":"Azione non riuscita: {msg}","editor.device_id":"Robot","editor.name":"Nome","editor.icon":"Icona","editor.color":"Colore","editor.modes":"Modalit\xE0 di pulizia","editor.default_mode":"Modalit\xE0 iniziale","editor.rotate":"Rotazione aggiuntiva della mappa","editor.map_height":"Altezza della mappa (px, 0 = automatica)","editor.live_camera":"Videocamera live (telecomando)","editor.show_path":"Mostra il percorso di pulizia","editor.show_restrictions":"Mostra zone vietate e muri virtuali","editor.show_room_labels":"Mostra i nomi delle stanze","editor.show_furniture":"Mostra mobili e tappeti","editor.show_obstacles":"Mostra gli ostacoli","editor.map_style":"Stile della mappa","editor.map_style_vector":"Disegnata dalla card (interattiva, editor della mappa)","editor.map_style_image":"Immagine della mappa dell'integrazione","editor.setting":"Impostazione","editor.station_actions":"Pulsanti","editor.station_actions_helper":"Se non ne scegli nessuno, compaiono i primi quattro che il robot ha.","group.about":"Informazioni","about.version":"Versione della card","about.debug":"Info di debug per una segnalazione","about.download":"Scarica","about.copy":"Copia","about.copied":"Info di debug copiate","about.report":"Segnala un problema","about.debug_note":"Le info di debug elencano entit\xE0, stati e impostazioni del robot, senza token, indirizzi IP e MAC, email o numeri di serie. Contengono i nomi delle stanze e la loro posizione sulla mappa: controllale prima di allegarle a una segnalazione.","obstacle.unknown":"Ostacolo","obstacle.confidence":"Affidabilit\xE0 {n}%","obstacle.ignored":"Ignorato, il robot ci passa sopra","editor.hide":"Sezioni nascoste","editor.map_options":"Mappa","editor.section.header":"Intestazione","editor.section.alerts":"Avvisi","editor.section.status":"Stato","editor.section.map":"Mappa","editor.section.modes":"Selettore modalit\xE0","editor.section.quick":"Impostazioni rapide","editor.section.actions":"Pulsanti","editor.section.menu":"Menu"},yo={"mode.all":"Ganzes Zuhause","mode.rooms":"R\xE4ume","mode.zone":"Zone","mode.spot":"Punkt","mode.goto":"Hinfahren","hint.all":"Reinigt alle R\xE4ume mit den aktuellen Einstellungen","hint.rooms":"Tippe die R\xE4ume in der gew\xFCnschten Reihenfolge an","hint.zone":"Ziehe auf der Karte, um eine Zone zu zeichnen","hint.zone_edit":"Ziehe eine Zone, um sie zu verschieben, oder ihre Ecke, um die Gr\xF6\xDFe zu \xE4ndern","hint.spot":"Tippe auf die Stelle, die gereinigt werden soll","hint.goto":"Tippe auf das Ziel des Roboters","action.start":"Starten","action.pause":"Pausieren","action.resume":"Fortsetzen","action.stop":"Stoppen","action.dock":"Zur Station","action.locate":"Orten","action.clean_rooms":"{n} R\xE4ume reinigen","action.clean_room":"1 Raum reinigen","action.clean_zones":"{n} Zonen reinigen","action.clean_zone":"1 Zone reinigen","action.clean_spot":"Stelle reinigen","action.go_here":"Hierhin fahren","action.clear":"Auswahl aufheben","action.passes":"Durchg\xE4nge","map.zoom_in":"Vergr\xF6\xDFern","map.zoom_out":"Verkleinern","map.fit":"Karte einpassen","map.loading":"Karte wird geladen","map.unavailable":"Karte nicht verf\xFCgbar","map.static_hint":"Aktiviere die Kamera \u201EAktuelle Kartendaten\u201C f\xFCr die interaktive Karte","map.delete_zone":"Zone l\xF6schen","map.edit_zone":"Zonengr\xF6\xDFe \xE4ndern (Pfeiltasten, Umschalt + Pfeiltasten zum Verschieben)","map.max_zones":"H\xF6chstens {n} Zonen","status.battery":"Akku","status.progress":"Fortschritt","status.area":"Fl\xE4che","status.time":"Dauer","status.room":"Raum","status.drying":"Trocknung","status.last_run":"Letzte Reinigung","status.offline":"Der Roboter ist offline","sheet.cleaning":"Reinigung","sheet.rooms":"R\xE4ume","sheet.station":"Station","sheet.maintenance":"Wartung","sheet.settings":"Einstellungen","sheet.history":"Verlauf","sheet.remote":"Fernsteuerung","remote.hint":"Halte einen Pfeil gedr\xFCckt, um den Roboter zu bewegen, und lass ihn los, um ihn anzuhalten.","remote.forward":"Vorw\xE4rts","remote.back":"R\xFCckw\xE4rts","remote.left":"Nach links drehen","remote.right":"Nach rechts drehen","remote.stop":"Anhalten","remote.fast":"Schnell","remote.begin":"Starten","remote.end":"Beenden","remote.sound":"Roboterton","remote.talk":"\xDCber den Roboter sprechen","remote.recording":"Aufnahme: zum Senden erneut tippen","remote.played":"Auf dem Roboter abgespielt","remote.no_sound":"Kein Ton vom Roboter","remote.not_played":"Der Roboter hat es nicht abgespielt","remote.https":"Sprechen braucht die https-Adresse","remote.no_mic":"Das Mikrofon ist nicht erlaubt","edit.merge":"Zusammenf\xFChren","edit.split":"Teilen","edit.merge_rooms":"R\xE4ume zusammenf\xFChren","edit.split_room":"Raum teilen","edit.confirm":"Erneut tippen, um die Karte zu \xE4ndern","edit.hint_merge":"Tippe auf zwei benachbarte R\xE4ume","edit.hint_split":"Tippe auf den Raum, der geteilt werden soll","edit.hint_line":"Ziehe eine Linie durch den Raum","edit.rooms":"Karte bearbeiten","edit.group_rooms":"R\xE4ume","edit.group_zones":"Zonen","edit.group_carpets":"Teppiche","edit.group_map":"Karte","edit.nogo":"Sperrzone","edit.nomop":"Kein Wischen","edit.wall":"Wand","edit.save_zones":"Zonen speichern","edit.save_carpets":"Teppiche speichern","edit.hint_nogo":"Ziehe, um eine Sperrzone zu zeichnen, oder ziehe eine, um sie zu verschieben","edit.hint_nomop":"Ziehe, um eine Nicht-Wischen-Zone zu zeichnen, oder ziehe eine, um sie zu verschieben","edit.hint_wall":"Ziehe, um eine Wand zu zeichnen, oder tippe auf eine, um sie auszuw\xE4hlen","edit.hint_carpet":"Ziehe, um einen Teppich hinzuzuf\xFCgen, oder tippe auf einen erkannten, um ihn zu ignorieren","edit.hint_locked":"Bearbeiten ist gesperrt, solange der Roboter arbeitet","edit.carpet_warning":"Hinzugef\xFCgte Teppiche behalten ihre Form, aber ihr Typ kann zur\xFCckgesetzt werden","edit.delete_wall":"Wand l\xF6schen","edit.new_map":"Eine neue Karte wartet","edit.save_map":"Speichern","edit.discard_map":"Verwerfen","edit.replace_map":"Aktuelle Karte ersetzen","edit.rename":"Umbenennen","edit.backup_hint":"Einen Wiederherstellungspunkt dieser Karte speichern","edit.backup":"Sichern","edit.restore_points":"Wiederherstellungspunkte","edit.restore":"Wiederherstellen","edit.no_backups":"Noch keine Wiederherstellungspunkte","edit.delete_map":"Diese Karte l\xF6schen","edit.done":"Schlie\xDFen","sheet.close":"Schlie\xDFen","group.mode":"Modus","group.suction":"Saugen","group.mopping":"Wischen","group.route":"Route","group.carpets":"Teppiche","group.station_status":"Status","group.station_actions":"Aktionen","group.mop_washing":"Moppw\xE4sche","group.drying":"Trocknung","group.emptying":"Entleerung und Wasser","group.obstacles":"Hindernisse und KI","group.charging":"Laden","group.dnd":"Nicht st\xF6ren","group.voice":"Stimme und Licht","group.map":"Karte","group.system":"System","group.other":"Sonstiges","group.diagnostics":"Diagnose","group.consumables":"Verbrauchsteile","group.totals":"Gesamt","group.order":"Reinigungsreihenfolge","group.room_settings":"Raumeinstellungen","group.shortcuts":"Kurzbefehle","group.schedule":"Zeitplan","group.runs":"Letzte Reinigungen","group.obstacle_photos":"Hindernisse","consumable.main_brush":"Hauptb\xFCrste","consumable.side_brush":"Seitenb\xFCrste","consumable.filter":"Filter","consumable.mop_pad":"Wischwalze","consumable.sensor_dirty":"Sensoren","consumable.wheel_dirty":"Rad","consumable.water_outlet_filter_dirty":"Wasserauslassfilter","consumable.onboard_dirty_water_tank":"Interner Schmutzwassertank","consumable.reset":"Zur\xFCcksetzen","consumable.reset_name":"{name} zur\xFCcksetzen","consumable.confirm":"{name} zur\xFCcksetzen?","consumable.left":"noch {h}","maint.all_good":"Alles in Ordnung","maint.replace_one":"Bald ersetzen: {name}","maint.due_many":"{n} Teile bald ersetzen","maint.next":"Als N\xE4chstes: {name}","maint.hours":"{n} h","maint.days":"etwa {n} Tage","rooms.customize":"Einstellungen pro Raum","rooms.customize_off":"Aktiviere die Einstellungen pro Raum, um Modus, Saugkraft und Wassermenge f\xFCr jeden Raum festzulegen.","rooms.hidden":"Ausgeblendet","rooms.order":"Reihenfolge","rooms.none":"Keine R\xE4ume auf dieser Karte","history.empty":"Noch keine Reinigungen","history.completed":"Abgeschlossen","history.interrupted":"Unterbrochen","history.show_map":"Karte anzeigen","history.hide_map":"Karte ausblenden","common.cancel":"Abbrechen","common.confirm":"Best\xE4tigen","common.on":"An","common.off":"Aus","common.none":"Keine","common.read_only":"Schreibgesch\xFCtzt","common.more_info":"Weitere Informationen","error.no_device":"W\xE4hle deinen Roboter im Karteneditor aus","error.not_found":"Kein Dreame-Roboter f\xFCr dieses Ger\xE4t gefunden","error.service":"Aktion fehlgeschlagen: {msg}","editor.device_id":"Roboter","editor.name":"Name","editor.icon":"Symbol","editor.color":"Farbe","editor.modes":"Reinigungsmodi","editor.default_mode":"Standardmodus","editor.rotate":"Zus\xE4tzliche Kartendrehung","editor.map_height":"Kartenh\xF6he (px, 0 = automatisch)","editor.live_camera":"Live-Videokamera (Fernsteuerung)","editor.show_path":"Reinigungsweg anzeigen","editor.show_restrictions":"Sperrzonen und virtuelle W\xE4nde anzeigen","editor.show_room_labels":"Raumnamen anzeigen","editor.show_furniture":"M\xF6bel und Teppiche anzeigen","editor.show_obstacles":"Hindernisse anzeigen","editor.map_style":"Kartenstil","editor.map_style_vector":"Von der Karte gezeichnet (interaktiv, Karteneditor)","editor.map_style_image":"Kartenbild der Integration","editor.setting":"Einstellung","editor.station_actions":"Schaltfl\xE4chen","editor.station_actions_helper":"Ohne Auswahl werden die ersten vier angezeigt, die der Roboter hat.","group.about":"Info","about.version":"Version der Karte","about.debug":"Debug-Infos","about.download":"Herunterladen","about.copy":"Kopieren","about.copied":"Debug-Infos kopiert","about.report":"Problem melden","about.debug_note":"Die Debug-Infos listen Entit\xE4ten, Zust\xE4nde und Einstellungen des Roboters auf, ohne Tokens, IP- und MAC-Adressen, E-Mail-Adressen oder Seriennummern. Sie enthalten die Raumnamen und ihre Position auf der Karte: Pr\xFCfe sie, bevor du sie an einen Bericht anh\xE4ngst.","obstacle.unknown":"Hindernis","obstacle.confidence":"{n} % Sicherheit","obstacle.ignored":"Ignoriert, der Roboter f\xE4hrt dar\xFCber","editor.hide":"Ausgeblendete Bereiche","editor.map_options":"Karte","editor.section.header":"Kopfzeile","editor.section.alerts":"Warnungen","editor.section.status":"Statusanzeigen","editor.section.map":"Karte","editor.section.modes":"Modusauswahl","editor.section.quick":"Schnelleinstellungen","editor.section.actions":"Schaltfl\xE4chen","editor.section.menu":"Men\xFC"},xo={"mode.all":"Toute la maison","mode.rooms":"Pi\xE8ces","mode.zone":"Zone","mode.spot":"Point","mode.goto":"Aller \xE0","hint.all":"Nettoie toutes les pi\xE8ces avec les r\xE9glages actuels","hint.rooms":"Touchez les pi\xE8ces \xE0 nettoyer, dans l'ordre","hint.zone":"Faites glisser sur la carte pour dessiner une zone","hint.zone_edit":"Faites glisser une zone pour la d\xE9placer, son coin pour la redimensionner","hint.spot":"Touchez le point \xE0 nettoyer","hint.goto":"Touchez l'endroit o\xF9 le robot doit aller","action.start":"D\xE9marrer","action.pause":"Pause","action.resume":"Reprendre","action.stop":"Arr\xEAter","action.dock":"Base","action.locate":"Localiser","action.clean_rooms":"Nettoyer {n} pi\xE8ces","action.clean_room":"Nettoyer 1 pi\xE8ce","action.clean_zones":"Nettoyer {n} zones","action.clean_zone":"Nettoyer 1 zone","action.clean_spot":"Nettoyer ici","action.go_here":"Aller ici","action.clear":"Effacer la s\xE9lection","action.passes":"Passages","map.zoom_in":"Zoom avant","map.zoom_out":"Zoom arri\xE8re","map.fit":"Ajuster la carte","map.loading":"Chargement de la carte","map.unavailable":"Carte non disponible","map.static_hint":"Activez la cam\xE9ra \xAB\xA0Donn\xE9es de la carte actuelle\xA0\xBB pour la carte interactive","map.delete_zone":"Supprimer la zone","map.edit_zone":"Redimensionner la zone (fl\xE8ches, Maj + fl\xE8ches pour la d\xE9placer)","map.max_zones":"{n} zones au maximum","status.battery":"Batterie","status.progress":"Progression","status.area":"Surface","status.time":"Dur\xE9e","status.room":"Pi\xE8ce","status.drying":"S\xE9chage","status.last_run":"Dernier nettoyage","status.offline":"Le robot est hors ligne","sheet.cleaning":"Nettoyage","sheet.rooms":"Pi\xE8ces","sheet.station":"Station","sheet.maintenance":"Entretien","sheet.settings":"Param\xE8tres","sheet.history":"Historique","sheet.remote":"T\xE9l\xE9commande","remote.hint":"Maintenez une fl\xE8che pour d\xE9placer le robot, rel\xE2chez-la pour l'arr\xEAter.","remote.forward":"Avancer","remote.back":"Reculer","remote.left":"Tourner \xE0 gauche","remote.right":"Tourner \xE0 droite","remote.stop":"Arr\xEAter","remote.fast":"Rapide","remote.begin":"D\xE9marrer","remote.end":"Terminer","remote.sound":"Son du robot","remote.talk":"Parler via le robot","remote.recording":"Enregistrement : touchez \xE0 nouveau pour envoyer","remote.played":"Lu sur le robot","remote.no_sound":"Aucun son du robot","remote.not_played":"Le robot ne l'a pas lu","remote.https":"Parler n\xE9cessite l'adresse https","remote.no_mic":"Le microphone n'est pas autoris\xE9","edit.merge":"Fusionner","edit.split":"Diviser","edit.merge_rooms":"Fusionner les pi\xE8ces","edit.split_room":"Diviser la pi\xE8ce","edit.confirm":"Touchez \xE0 nouveau pour modifier la carte","edit.hint_merge":"Touchez deux pi\xE8ces voisines","edit.hint_split":"Touchez la pi\xE8ce \xE0 diviser","edit.hint_line":"Tracez une ligne \xE0 travers la pi\xE8ce","edit.rooms":"Modifier la carte","edit.group_rooms":"Pi\xE8ces","edit.group_zones":"Zones","edit.group_carpets":"Tapis","edit.group_map":"Carte","edit.nogo":"Interdite","edit.nomop":"Sans lavage","edit.wall":"Mur","edit.save_zones":"Enregistrer les zones","edit.save_carpets":"Enregistrer les tapis","edit.hint_nogo":"Faites glisser pour tracer une zone interdite, ou d\xE9placez-en une","edit.hint_nomop":"Faites glisser pour tracer une zone sans lavage, ou d\xE9placez-en une","edit.hint_wall":"Faites glisser pour tracer un mur, ou touchez-en un pour le choisir","edit.hint_carpet":"Faites glisser pour ajouter un tapis, ou touchez un tapis d\xE9tect\xE9 pour l'ignorer","edit.hint_locked":"Modification bloqu\xE9e pendant que le robot fonctionne","edit.carpet_warning":"Les tapis ajout\xE9s gardent leur forme, mais leur type peut \xEAtre r\xE9initialis\xE9","edit.delete_wall":"Supprimer le mur","edit.new_map":"Une nouvelle carte est en attente","edit.save_map":"Enregistrer","edit.discard_map":"Abandonner","edit.replace_map":"Remplacer la carte actuelle","edit.rename":"Renommer","edit.backup_hint":"Enregistrer un point de restauration de cette carte","edit.backup":"Sauvegarder","edit.restore_points":"Points de restauration","edit.restore":"Restaurer","edit.no_backups":"Aucun point de restauration","edit.delete_map":"Supprimer cette carte","edit.done":"Fermer","sheet.close":"Fermer","group.mode":"Mode","group.suction":"Aspiration","group.mopping":"Lavage des sols","group.route":"Itin\xE9raire","group.carpets":"Tapis","group.station_status":"\xC9tat","group.station_actions":"Actions","group.mop_washing":"Lavage de la serpilli\xE8re","group.drying":"S\xE9chage","group.emptying":"Vidage et eau","group.obstacles":"Obstacles et IA","group.charging":"Recharge","group.dnd":"Ne pas d\xE9ranger","group.voice":"Voix et lumi\xE8res","group.map":"Carte","group.system":"Syst\xE8me","group.other":"Autres","group.diagnostics":"Diagnostic","group.consumables":"Consommables","group.totals":"Totaux","group.order":"Ordre de nettoyage","group.room_settings":"R\xE9glages de la pi\xE8ce","group.shortcuts":"Raccourcis","group.schedule":"Programmation","group.runs":"Nettoyages r\xE9cents","group.obstacle_photos":"Obstacles","consumable.main_brush":"Brosse principale","consumable.side_brush":"Brosse lat\xE9rale","consumable.filter":"Filtre","consumable.mop_pad":"Rouleau serpilli\xE8re","consumable.sensor_dirty":"Capteurs","consumable.wheel_dirty":"Roue","consumable.water_outlet_filter_dirty":"Filtre de sortie d'eau","consumable.onboard_dirty_water_tank":"R\xE9servoir d'eau sale embarqu\xE9","consumable.reset":"R\xE9initialiser","consumable.reset_name":"R\xE9initialiser\xA0: {name}","consumable.confirm":"R\xE9initialiser\xA0: {name}\xA0?","consumable.left":"encore {h}","maint.all_good":"Tout est en ordre","maint.replace_one":"\xC0 remplacer bient\xF4t\xA0: {name}","maint.due_many":"{n} \xE9l\xE9ments \xE0 remplacer bient\xF4t","maint.next":"\xC0 suivre\xA0: {name}","maint.hours":"{n} h","maint.days":"environ {n} jours","rooms.customize":"R\xE9glages par pi\xE8ce","rooms.customize_off":"Activez les r\xE9glages par pi\xE8ce pour choisir le mode, l'aspiration et l'eau de chaque pi\xE8ce.","rooms.hidden":"Masqu\xE9e","rooms.order":"Ordre","rooms.none":"Aucune pi\xE8ce sur cette carte","history.empty":"Aucun nettoyage pour l'instant","history.completed":"Termin\xE9","history.interrupted":"Interrompu","history.show_map":"Afficher la carte","history.hide_map":"Masquer la carte","common.cancel":"Annuler","common.confirm":"Confirmer","common.on":"Activ\xE9","common.off":"D\xE9sactiv\xE9","common.none":"Aucun","common.read_only":"Lecture seule","common.more_info":"Plus d'informations","error.no_device":"Choisissez votre robot dans l'\xE9diteur de la carte","error.not_found":"Aucun robot Dreame trouv\xE9 pour cet appareil","error.service":"\xC9chec de l'action\xA0: {msg}","editor.device_id":"Robot","editor.name":"Nom","editor.icon":"Ic\xF4ne","editor.color":"Couleur","editor.modes":"Modes de nettoyage","editor.default_mode":"Mode par d\xE9faut","editor.rotate":"Rotation suppl\xE9mentaire de la carte","editor.map_height":"Hauteur de la carte (px, 0 = automatique)","editor.live_camera":"Cam\xE9ra vid\xE9o en direct (t\xE9l\xE9commande)","editor.show_path":"Afficher le trajet de nettoyage","editor.show_restrictions":"Afficher les zones interdites et les murs virtuels","editor.show_room_labels":"Afficher le nom des pi\xE8ces","editor.show_furniture":"Afficher les meubles et les tapis","editor.show_obstacles":"Afficher les obstacles","editor.map_style":"Style de carte","editor.map_style_vector":"Dessin\xE9e par la carte (interactive, \xE9diteur de carte)","editor.map_style_image":"Image de la carte de l'int\xE9gration","editor.setting":"R\xE9glage","editor.station_actions":"Boutons","editor.station_actions_helper":"Sans s\xE9lection, les quatre premiers dont dispose le robot sont affich\xE9s.","group.about":"\xC0 propos","about.version":"Version de la carte","about.debug":"Infos de d\xE9bogage","about.download":"T\xE9l\xE9charger","about.copy":"Copier","about.copied":"Infos de d\xE9bogage copi\xE9es","about.report":"Signaler un probl\xE8me","about.debug_note":"Les infos de d\xE9bogage listent les entit\xE9s, \xE9tats et r\xE9glages du robot, sans jetons, adresses IP et MAC, e-mails ni num\xE9ros de s\xE9rie. Elles contiennent le nom des pi\xE8ces et leur position sur la carte\xA0: v\xE9rifiez-les avant de les joindre \xE0 un rapport.","obstacle.unknown":"Obstacle","obstacle.confidence":"Fiabilit\xE9 {n}\xA0%","obstacle.ignored":"Ignor\xE9, le robot passe dessus","editor.hide":"Sections masqu\xE9es","editor.map_options":"Carte","editor.section.header":"En-t\xEAte","editor.section.alerts":"Alertes","editor.section.status":"Indicateurs d'\xE9tat","editor.section.map":"Carte","editor.section.modes":"S\xE9lecteur de mode","editor.section.quick":"R\xE9glages rapides","editor.section.actions":"Boutons","editor.section.menu":"Menu"},wo={"mode.all":"Toda la casa","mode.rooms":"Habitaciones","mode.zone":"Zona","mode.spot":"Punto","mode.goto":"Ir a","hint.all":"Limpia todas las habitaciones con los ajustes actuales","hint.rooms":"Toca las habitaciones que quieres limpiar, en orden","hint.zone":"Arrastra en el mapa para dibujar una zona","hint.zone_edit":"Arrastra una zona para moverla, o su esquina para cambiar su tama\xF1o","hint.spot":"Toca el punto que quieres limpiar","hint.goto":"Toca a d\xF3nde debe ir el robot","action.start":"Iniciar","action.pause":"Pausar","action.resume":"Reanudar","action.stop":"Detener","action.dock":"Base","action.locate":"Localizar","action.clean_rooms":"Limpiar {n} cuartos","action.clean_room":"Limpiar 1 cuarto","action.clean_zones":"Limpiar {n} zonas","action.clean_zone":"Limpiar 1 zona","action.clean_spot":"Limpiar aqu\xED","action.go_here":"Ir aqu\xED","action.clear":"Borrar selecci\xF3n","action.passes":"Pasadas","map.zoom_in":"Acercar","map.zoom_out":"Alejar","map.fit":"Ajustar el mapa","map.loading":"Cargando el mapa","map.unavailable":"Mapa no disponible","map.static_hint":"Activa la c\xE1mara \xABDatos del mapa actual\xBB para el mapa interactivo","map.delete_zone":"Eliminar zona","map.edit_zone":"Cambiar el tama\xF1o de la zona (flechas, May\xFAs + flechas para moverla)","map.max_zones":"Como m\xE1ximo {n} zonas","status.battery":"Bater\xEDa","status.progress":"Progreso","status.area":"\xC1rea","status.time":"Tiempo","status.room":"Habitaci\xF3n","status.drying":"Secado","status.last_run":"\xDAltima limpieza","status.offline":"El robot est\xE1 sin conexi\xF3n","sheet.cleaning":"Limpieza","sheet.rooms":"Habitaciones","sheet.station":"Estaci\xF3n","sheet.maintenance":"Mantenimiento","sheet.settings":"Ajustes","sheet.history":"Historial","sheet.remote":"Control remoto","remote.hint":"Mant\xE9n pulsada una flecha para mover el robot y su\xE9ltala para detenerlo.","remote.forward":"Adelante","remote.back":"Atr\xE1s","remote.left":"Girar a la izquierda","remote.right":"Girar a la derecha","remote.stop":"Detener","remote.fast":"R\xE1pido","remote.begin":"Iniciar","remote.end":"Terminar","remote.sound":"Sonido del robot","remote.talk":"Hablar a trav\xE9s del robot","remote.recording":"Grabando: toca de nuevo para enviar","remote.played":"Reproducido en el robot","remote.no_sound":"Sin sonido del robot","remote.not_played":"El robot no lo reprodujo","remote.https":"Hablar necesita la direcci\xF3n https","remote.no_mic":"El micr\xF3fono no est\xE1 permitido","edit.merge":"Unir","edit.split":"Dividir","edit.merge_rooms":"Unir habitaciones","edit.split_room":"Dividir habitaci\xF3n","edit.confirm":"Toca de nuevo para cambiar el mapa","edit.hint_merge":"Toca dos habitaciones vecinas","edit.hint_split":"Toca la habitaci\xF3n que quieres dividir","edit.hint_line":"Dibuja una l\xEDnea a trav\xE9s de la habitaci\xF3n","edit.rooms":"Editar mapa","edit.group_rooms":"Habitaciones","edit.group_zones":"Zonas","edit.group_carpets":"Alfombras","edit.group_map":"Mapa","edit.nogo":"Prohibida","edit.nomop":"Sin fregar","edit.wall":"Pared","edit.save_zones":"Guardar zonas","edit.save_carpets":"Guardar alfombras","edit.hint_nogo":"Arrastra para dibujar una zona prohibida, o arrastra una para moverla","edit.hint_nomop":"Arrastra para dibujar una zona sin fregar, o arrastra una para moverla","edit.hint_wall":"Arrastra para dibujar una pared, o toca una para elegirla","edit.hint_carpet":"Arrastra para a\xF1adir una alfombra, o toca una detectada para ignorarla","edit.hint_locked":"La edici\xF3n est\xE1 bloqueada mientras el robot trabaja","edit.carpet_warning":"Las alfombras a\xF1adidas conservan su forma, pero su tipo puede restablecerse","edit.delete_wall":"Eliminar pared","edit.new_map":"Hay un mapa nuevo pendiente","edit.save_map":"Guardar","edit.discard_map":"Descartar","edit.replace_map":"Reemplazar el mapa actual","edit.rename":"Cambiar nombre","edit.backup_hint":"Guardar un punto de restauraci\xF3n de este mapa","edit.backup":"Copia de seguridad","edit.restore_points":"Puntos de restauraci\xF3n","edit.restore":"Restaurar","edit.no_backups":"A\xFAn no hay puntos de restauraci\xF3n","edit.delete_map":"Eliminar este mapa","edit.done":"Cerrar","sheet.close":"Cerrar","group.mode":"Modo","group.suction":"Aspiraci\xF3n","group.mopping":"Fregado","group.route":"Ruta","group.carpets":"Alfombras","group.station_status":"Estado","group.station_actions":"Acciones","group.mop_washing":"Lavado de la mopa","group.drying":"Secado","group.emptying":"Vaciado y agua","group.obstacles":"Obst\xE1culos e IA","group.charging":"Carga","group.dnd":"No molestar","group.voice":"Voz y luces","group.map":"Mapa","group.system":"Sistema","group.other":"Otros","group.diagnostics":"Diagn\xF3stico","group.consumables":"Consumibles","group.totals":"Totales","group.order":"Orden de limpieza","group.room_settings":"Ajustes de la habitaci\xF3n","group.shortcuts":"Atajos","group.schedule":"Programaci\xF3n","group.runs":"Limpiezas recientes","group.obstacle_photos":"Obst\xE1culos","consumable.main_brush":"Cepillo principal","consumable.side_brush":"Cepillo lateral","consumable.filter":"Filtro","consumable.mop_pad":"Rodillo de fregado","consumable.sensor_dirty":"Sensores","consumable.wheel_dirty":"Rueda","consumable.water_outlet_filter_dirty":"Filtro de salida de agua","consumable.onboard_dirty_water_tank":"Dep\xF3sito interno de agua sucia","consumable.reset":"Restablecer","consumable.reset_name":"Restablecer {name}","consumable.confirm":"\xBFRestablecer {name}?","consumable.left":"quedan {h}","maint.all_good":"Todo en orden","maint.replace_one":"Cambiar pronto: {name}","maint.due_many":"{n} piezas por cambiar pronto","maint.next":"Siguiente: {name}","maint.hours":"{n} h","maint.days":"unos {n} d\xEDas","rooms.customize":"Ajustes por habitaci\xF3n","rooms.customize_off":"Activa los ajustes por habitaci\xF3n para elegir el modo, la succi\xF3n y el agua de cada habitaci\xF3n.","rooms.hidden":"Oculta","rooms.order":"Orden","rooms.none":"No hay habitaciones en este mapa","history.empty":"Todav\xEDa no hay limpiezas","history.completed":"Completada","history.interrupted":"Interrumpida","history.show_map":"Mostrar el mapa","history.hide_map":"Ocultar el mapa","common.cancel":"Cancelar","common.confirm":"Confirmar","common.on":"Activado","common.off":"Desactivado","common.none":"Ninguno","common.read_only":"Solo lectura","common.more_info":"M\xE1s informaci\xF3n","error.no_device":"Elige tu robot en el editor de la tarjeta","error.not_found":"No se encontr\xF3 ning\xFAn robot Dreame para este dispositivo","error.service":"La acci\xF3n ha fallado: {msg}","editor.device_id":"Robot","editor.name":"Nombre","editor.icon":"Icono","editor.color":"Color","editor.modes":"Modos de limpieza","editor.default_mode":"Modo predeterminado","editor.rotate":"Rotaci\xF3n adicional del mapa","editor.map_height":"Altura del mapa (px, 0 = autom\xE1tica)","editor.live_camera":"C\xE1mara de v\xEDdeo en directo (control remoto)","editor.show_path":"Mostrar el recorrido de limpieza","editor.show_restrictions":"Mostrar zonas prohibidas y paredes virtuales","editor.show_room_labels":"Mostrar los nombres de las habitaciones","editor.show_furniture":"Mostrar muebles y alfombras","editor.show_obstacles":"Mostrar obst\xE1culos","editor.map_style":"Estilo del mapa","editor.map_style_vector":"Dibujado por la tarjeta (interactivo, editor de mapa)","editor.map_style_image":"Imagen del mapa de la integraci\xF3n","editor.setting":"Ajuste","editor.station_actions":"Botones","editor.station_actions_helper":"Sin selecci\xF3n, se muestran los cuatro primeros que tiene el robot.","group.about":"Acerca de","about.version":"Versi\xF3n de la tarjeta","about.debug":"Datos de depuraci\xF3n","about.download":"Descargar","about.copy":"Copiar","about.copied":"Informaci\xF3n de depuraci\xF3n copiada","about.report":"Informar de un problema","about.debug_note":"La informaci\xF3n de depuraci\xF3n incluye las entidades, los estados y los ajustes del robot, sin tokens, direcciones IP y MAC, correos electr\xF3nicos ni n\xFAmeros de serie. Incluye los nombres de las habitaciones y su posici\xF3n en el mapa: rev\xEDsala antes de adjuntarla a un informe.","obstacle.unknown":"Obst\xE1culo","obstacle.confidence":"Confianza del {n}%","obstacle.ignored":"Ignorado, el robot pasa por encima","editor.hide":"Secciones ocultas","editor.map_options":"Mapa","editor.section.header":"Encabezado","editor.section.alerts":"Alertas","editor.section.status":"Indicadores de estado","editor.section.map":"Mapa","editor.section.modes":"Selector de modo","editor.section.quick":"Ajustes r\xE1pidos","editor.section.actions":"Botones","editor.section.menu":"Men\xFA"},ci={en:xt,it:vo,de:yo,fr:xo,es:wo};function li(o){return o?.locale?.language||o?.language||"en"}function wt(o,t){return li(o).split("-")[0]==="de"?t:t.toLowerCase()}function w(o,t,e){let i=li(o),r=(ci[i]||ci[i.split("-")[0]]||xt)[t]??xt[t]??t;if(e)for(let[s,c]of Object.entries(e))r=r.replace(`{${s}}`,String(c));return r}var y="dreame_vacuum",$o=/_room_(\d+)_/,ko=new Set(["unavailable","unknown",""]),S=new Set(["cleaning","returning","paused"]);function qe(o){let t=o?.attributes.selected_map_id??o?.attributes.selected_map;return t==null||t===""?void 0:String(t)}function _(o){return!!o&&!ko.has(o.state)}function te(o){return o.charAt(0).toUpperCase()+o.slice(1).replace(/_/g," ")}function N(o){if(!_(o)||o.attributes.restored)return!1;let t=o.attributes.options;return!(Array.isArray(t)&&(t.length===0||t.length===1&&t[0]==="unavailable"))}function $t(o,t,e){let i=o.states[t],n=o.states[e],r=s=>s?(s.attributes.restored?1:0)+(_(s)?2:0):0;return r(i)>r(n)}function zo(o,t){if(t.device_id)return t.device_id;if(t.entity)return o.entities?.[t.entity]?.device_id??void 0}function ie(o,t){let e=zo(o,t),i=e?o.devices?.[e]:void 0,n={deviceId:e,deviceName:i?.name_by_user||i?.name||"",global:new Map,rooms:new Map,all:[]};if(!e)return t.entity&&(n.vacuum=t.entity),n;for(let r of Object.values(o.entities||{})){if(r.device_id!==e)continue;let s=r.entity_id;n.all.push(s);let c=s.split(".")[0],a=r.translation_key||(c==="vacuum"?"vacuum":void 0);if(c==="vacuum"){(!n.vacuum||$t(o,s,n.vacuum))&&(n.vacuum=s);continue}if(!a)continue;let d=`${c}.${a}`,p=c!=="camera"?$o.exec(s):null;if(p){let u=Number(p[1]),f=n.rooms.get(u);f||n.rooms.set(u,f=new Map),(!f.has(d)||$t(o,s,f.get(d)))&&f.set(d,s)}else(!n.global.has(d)||$t(o,s,n.global.get(d)))&&n.global.set(d,s)}return!n.vacuum&&t.entity&&(n.vacuum=t.entity),n.all.sort(),n}function di(o){return Object.values(o.entities||{}).find(e=>e.platform===y&&e.entity_id.startsWith("vacuum.")&&e.device_id)?.device_id??void 0}function pi(o){let t=/github\.com\/[^/]+\/dreame-vacuum(?:[/?#]|$)/i,i=Object.values(o.states).find(n=>n.entity_id.startsWith("update.")&&(String(n.attributes.entity_picture??"").includes(`/${y}/icon`)||t.test(String(n.attributes.release_url??""))))?.attributes.installed_version;return typeof i=="string"?i:void 0}function oe(o,t,e){if(!o)return"";let i=String(o.attributes.friendly_name??o.entity_id),n=t.trim();return n&&i.startsWith(n)&&(i=i.slice(n.length).trim()),e&&i.endsWith(e)&&(i=i.slice(0,-e.length).trim()),i||(i=String(o.attributes.friendly_name??o.entity_id)),i.charAt(0).toUpperCase()+i.slice(1)}function ne(o,t,e){let i=(t.vacuum?o.states[t.vacuum]?.attributes:void 0)??{},n=i.rooms,r;return n&&typeof n=="object"&&!Array.isArray(n)?r=n[i.selected_map]??Object.values(n)[0]:Array.isArray(n)&&(r=n),!r?.length&&e&&(r=e),(r??[]).filter(s=>Number.isFinite(Number(s.id))).map(s=>{let c=Number(s.id),a=t.rooms.get(c)?.get("select.visibility");return{id:c,name:String(s.name??`#${c}`),icon:s.icon,hidden:a?o.states[a]?.state==="hidden":!1}})}function k(o,t,e){if(o.kind==="vector")return[(t+32768)/10,6554-(e+32768)/10];let[i,n,r,s,c,a]=o.affine;return[i*t+n*e+r,s*t+c*e+a]}function O(o,t,e){if(o.kind==="vector")return[Math.round(t*10-32768),Math.round((6554-e)*10-32768)];let[i,n,r,s,c,a]=o.affine,d=i*c-n*s;if(!d)return[0,0];let p=t-r,u=e-a;return[Math.round((c*p-n*u)/d),Math.round((i*u-s*p)/d)]}function je(o,t){return[[t[0],t[1]],[t[2],t[1]],[t[2],t[3]],[t[0],t[3]]].flatMap(([i,n])=>k(o,i,n))}function zt(o,t,e){let i=O(o,t[0],t[1]),n=O(o,e[0],e[1]);return[Math.min(i[0],n[0]),Math.min(i[1],n[1]),Math.max(i[0],n[0]),Math.max(i[1],n[1])]}function St(o,t,e=0){let i=(s,c)=>Math.abs(c-s)>=e?c:s+(c>=s?e:-e),n=i(o[0],t[0]),r=i(o[1],t[1]);return[Math.min(o[0],n),Math.min(o[1],r),Math.max(o[0],n),Math.max(o[1],r)]}function Et(o,t){for(let e=o.length-1;e>=0;e--){let i=o[e];if(t[0]>=i[0]&&t[0]<=i[2]&&t[1]>=i[1]&&t[1]<=i[3])return e}return-1}function So(o){if(!Array.isArray(o)||o.length<3)return;let[t,e,i]=o,n=[[t.vacuum.x,t.vacuum.y,1],[e.vacuum.x,e.vacuum.y,1],[i.vacuum.x,i.vacuum.y,1]],r=h=>h[0][0]*(h[1][1]*h[2][2]-h[1][2]*h[2][1])-h[0][1]*(h[1][0]*h[2][2]-h[1][2]*h[2][0])+h[0][2]*(h[1][0]*h[2][1]-h[1][1]*h[2][0]),s=r(n);if(!s)return;let c=h=>[0,1,2].map(v=>r(n.map((b,$)=>b.map((M,q)=>q===v?h[$]:M)))/s),[a,d,p]=c([t.map.x,e.map.x,i.map.x]),[u,f,g]=c([t.map.y,e.map.y,i.map.y]);return[a,d,p,u,f,g]}function Eo(o,t){let e=[137,80,78,71,13,10,26,10];for(let r=0;r<8;r++)if(o[r]!==e[r])throw new Error("Not a PNG image");let i=new DataView(o.buffer,o.byteOffset,o.byteLength),n=8;for(;n+8<=o.length;){let r=i.getUint32(n),s=String.fromCharCode(...o.subarray(n+4,n+8)),c=o.subarray(n+8,n+8+r);if(n+=12+r,s==="IEND")break;if(s!=="zTXt"&&s!=="tEXt")continue;let a=c.indexOf(0);if(!(a<0||String.fromCharCode(...c.subarray(0,a))!==t))return s==="zTXt"?{data:c.subarray(a+2),compressed:!0}:{data:c.subarray(a+1),compressed:!1}}}async function Ao(o){let t=new Blob([o]).stream().pipeThrough(new DecompressionStream("deflate"));return new Uint8Array(await new Response(t).arrayBuffer())}async function mi(o){let t=Eo(o,"ValetudoMap");if(!t)throw new Error("No ValetudoMap data in the image");let e=t.compressed?await Ao(t.data):t.data;return Ro(JSON.parse(new TextDecoder().decode(e)))}function Mo(o){let t=[],e=o.compressedPixels;if(Array.isArray(e)&&e.length){for(let r=0;r+2<e.length;r+=3)e[r+2]>0&&t.push([e[r],e[r+1],e[r+2]]);return t}let i=o.pixels;if(!Array.isArray(i))return t;let n=[];for(let r=0;r+1<i.length;r+=2)n.push([i[r],i[r+1]]);n.sort((r,s)=>r[1]-s[1]||r[0]-s[0]);for(let[r,s]of n){let c=t[t.length-1];c&&c[1]===s&&c[0]+c[2]===r?c[2]++:c&&c[1]===s&&r<c[0]+c[2]||t.push([r,s,1])}return t}function kt(o){let t=[...o].sort((n,r)=>n[1]-r[1]||n[0]-r[0]),e=new Map,i=[];for(let[n,r,s]of t){let c=`${n}:${s}`,a=e.get(c);if(a&&a.y+a.h===r)a.h++;else{let d={x:n,y:r,n:s,h:1};e.set(c,d),i.push(d)}}return i.map(n=>`M${n.x} ${n.y}h${n.n}v${n.h}h${-n.n}z`).join("")}function Ro(o){if(!o||!Array.isArray(o.layers))throw new Error("Invalid map data");let t=Number(o.pixelSize)||5,e={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},i=(g,h)=>{e.minX=Math.min(e.minX,g),e.minY=Math.min(e.minY,h),e.maxX=Math.max(e.maxX,g),e.maxY=Math.max(e.maxY,h)},n="",r="",s=[];for(let g of o.layers){let h=Mo(g);if(h.length){for(let[v,b,$]of h)i(v*t,b*t),i((v+$)*t,(b+1)*t);if(g.type==="floor")n+=kt(h);else if(g.type==="wall")r+=kt(h);else if(g.type==="segment"){let v=Number(g.metaData?.segmentId);if(!Number.isFinite(v))continue;let b=new Map,$=0,M=0,q=0,st=1/0,Oe=1/0,at=-1/0,He=-1/0;for(let[J,C,H]of h){let ue=b.get(C);ue||b.set(C,ue=[]),ue.push([J,H]),$+=(J+H/2)*H,M+=(C+.5)*H,q+=H,st=Math.min(st,J),Oe=Math.min(Oe,C),at=Math.max(at,J+H),He=Math.max(He,C+1)}let Ie=[$/q*t,M/q*t];if(!hi(b,Ie[0]/t,Ie[1]/t)){let J=Math.round((Oe+He)/2),C=Co(b,J);if(C){let[H,ue]=C.runs.reduce((Ut,qt)=>qt[1]>Ut[1]?qt:Ut);Ie=[(H+ue/2)*t,(C.y+.5)*t]}}s.push({id:v,name:g.metaData?.name??void 0,d:kt(h),rows:b,mid:Ie,size:[(at-st)*t,(He-Oe)*t]})}}}let c=g=>g&&g.points?.length>=2?{x:g.points[0],y:g.points[1],angle:Number(g.metaData?.angle)||0}:void 0,a=Array.isArray(o.entities)?o.entities:[],d=c(a.find(g=>g.type==="robot_position")),p=c(a.find(g=>g.type==="charger_location"));d&&i(d.x,d.y),p&&i(p.x,p.y);let u=(g,h=0)=>a.filter(v=>v.type===g&&Array.isArray(v.points)&&v.points.length>=h).map(v=>v.points),f=u("path").map(To).filter(g=>g.length>=4);return Number.isFinite(e.minX)||Object.assign(e,{minX:0,minY:0,maxX:100,maxY:100}),s.sort((g,h)=>g.id-h.id),{kind:"vector",pixelSize:t,rotation:Po(360-(Number(o.metaData?.rotation)||0)),floor:n,walls:r,segments:s,robot:d,charger:p,paths:f,noGo:u("no_go_area",6),noMop:u("no_mop_area",6),virtualWalls:u("virtual_wall",4),activeZones:u("active_zone",6),bounds:e}}function To(o){let t=[];for(let e=0;e+1<o.length;e+=2){let i=o[e],n=o[e+1];!Number.isFinite(i)||!Number.isFinite(n)||t.length>=2&&t[t.length-2]===i&&t[t.length-1]===n||t.push(i,n)}return t}function ui(o){let t="";for(let e of o){let i=e.length&-2;if(!(i<4)){t+=`M${e[0]} ${e[1]}L`;for(let n=2;n<i;n+=2)t+=(n>2?" ":"")+`${e[n]} ${e[n+1]}`}}return t}function Co(o,t){let e;for(let[i,n]of o)(!e||Math.abs(i-t)<Math.abs(e.y-t))&&(e={y:i,runs:n});return e}function hi(o,t,e){return!!o.get(Math.floor(e))?.some(([n,r])=>t>=n&&t<n+r)}function gi(o,t,e){if(o.kind==="vector"){let s=t/o.pixelSize,c=e/o.pixelSize;return o.segments.find(a=>hi(a.rows,s,c))?.id}let[i,n]=O(o,t,e),r=o.rooms.filter(s=>i>=s.box[0]&&i<=s.box[2]&&n>=s.box[1]&&n<=s.box[3]);return r.sort((s,c)=>(s.box[2]-s.box[0])*(s.box[3]-s.box[1])-(c.box[2]-c.box[0])*(c.box[3]-c.box[1])),r[0]?.id}function Po(o){return(Math.round((Number(o)||0)/90)*90%360+360)%360}function fi(o,t,e,i){let n=So(o.calibration_points);if(!n)return;let r={kind:"image",url:t,width:e,height:i,rotation:0,affine:n,rooms:[],bounds:{minX:0,minY:0,maxX:e,maxY:i}},s=o.rooms&&typeof o.rooms=="object"?Object.values(o.rooms):[];for(let a of s){let d=Number(a.room_id??a.id);if(!Number.isFinite(d)||![a.x0,a.y0,a.x1,a.y1].every(Number.isFinite))continue;let p=[Math.min(a.x0,a.x1),Math.min(a.y0,a.y1),Math.max(a.x0,a.x1),Math.max(a.y0,a.y1)],u=Number.isFinite(a.x)?a.x:(p[0]+p[2])/2,f=Number.isFinite(a.y)?a.y:(p[1]+p[3])/2;r.rooms.push({id:d,box:p,mid:k(r,u,f)})}let c=o.vacuum_position;if(c&&Number.isFinite(c.x)){let[a,d]=k(r,c.x,c.y);r.robot={x:a,y:d,angle:0}}return r}var R=o=>typeof o=="number"&&Number.isFinite(o)?o:Number(o);function bi(o,t,e,i,n){let r=n*Math.PI/180,s=Math.cos(r),c=Math.sin(r);return[[-e/2,-i/2],[e/2,-i/2],[e/2,i/2],[-e/2,i/2]].map(([a,d])=>[o+a*s-d*c,t+a*c+d*s])}function _i(o){return(Array.isArray(o?.furnitures)?o.furnitures:[]).map(e=>({x:R(e.x),y:R(e.y),w:R(e.width),h:R(e.height),angle:R(e.angle)||0,type:e.type?String(e.type):void 0})).filter(e=>[e.x,e.y,e.w,e.h].every(Number.isFinite)&&e.w>0&&e.h>0)}function vi(o){let t=r=>(Array.isArray(r)?r:[]).map(s=>[s.x0,s.y0,s.x1,s.y1,s.x2,s.y2,s.x3,s.y3].map(R)).filter(s=>s.every(Number.isFinite)),e=r=>[Math.min(r[0],r[2],r[4],r[6]),Math.min(r[1],r[3],r[5],r[7]),Math.max(r[0],r[2],r[4],r[6]),Math.max(r[1],r[3],r[5],r[7])],i=t(o?.deleted_carpets).map(e),n=t(o?.detected_carpets).filter(r=>!i.some(s=>e(r).every((c,a)=>Math.abs(c-s[a])<=20)));return[...t(o?.carpets),...n]}function yi(o){let t=o?.obstacles&&typeof o.obstacles=="object"?Object.entries(o.obstacles):[],e=Object.entries(o?.obstacle_picture??{});return t.map(([i,n])=>({id:i,x:R(n.x),y:R(n.y),type:n.type?String(n.type):void 0,room:n.room?String(n.room):void 0,possibility:Number.isFinite(R(n.possibility))?R(n.possibility):void 0,ignored:/ignored/i.test(String(n.ignore_status??""))&&!/not ignored/i.test(String(n.ignore_status??"")),picture:e.find(([r])=>r.split(":")[0].trim()===i)?.[1]})).filter(i=>Number.isFinite(i.x)&&Number.isFinite(i.y))}function Oo(o,t){if(o.segments.length!==t.segments.length)return!1;for(let e=0;e<o.segments.length;e++)if(o.segments[e].id!==t.segments[e].id)return!1;return Math.abs(o.bounds.minX-t.bounds.minX)<100&&Math.abs(o.bounds.maxY-t.bounds.maxY)<100}var Fe=class{constructor(t,e=2500,i=15e3,n=5e3){this.onChange=t;this.minInterval=e;this.fetchTimeout=i;this.retryDelay=n;this.loading=!1;this.keepPath=!1;this.inflight=!1;this.nextAllowed=0}update(t,e,i=e,n=!1){if(this.hass=t,this.keepPath=n,!e){this._cancelPending(),this.loadedKey=void 0,(this.map||this.error||this.loading)&&(this.map=void 0,this.error=void 0,this.loading=!1,this.onChange());return}let r=i||e;r===this.loadedKey||r===this.queued?.key||(this.queued={url:e,key:r},this.schedule())}dispose(){this._cancelPending(),this.loading=!1}_cancelPending(){this.timer!==void 0&&(clearTimeout(this.timer),this.timer=void 0),this.queued=void 0;let t=this.abort;this.abort=void 0,t?.abort(),this.inflight=!1}schedule(){if(this.inflight)return;this.timer!==void 0&&clearTimeout(this.timer);let t=Math.max(0,this.nextAllowed-Date.now());this.timer=setTimeout(()=>{this.timer=void 0,this.fetch()},t)}async fetch(){let t=this.queued,e=this.hass;if(!t||!e)return;this.queued=void 0,this.inflight=!0,this.nextAllowed=Date.now()+this.minInterval,this.map||(this.loading=!0,this.onChange());let i=new AbortController;this.abort=i;let n=setTimeout(()=>i.abort(),this.fetchTimeout);try{let{url:r}=t,c=!/[?&]token=/.test(r)&&e.fetchWithAuth?await e.fetchWithAuth(r,{signal:i.signal,cache:"no-store"}):await fetch(e.hassUrl?e.hassUrl(r):r,{credentials:"same-origin",cache:"no-store",signal:i.signal});if(!c.ok)throw new Error(`HTTP ${c.status}`);let a=await mi(new Uint8Array(await c.arrayBuffer()));if(this.abort!==i)return;!a.paths.length&&this.keepPath&&this.map?.paths.length&&Oo(this.map,a)&&(a.paths=this.map.paths),this.map=a,this.loadedKey=t.key,this.error=void 0}catch(r){if(this.abort!==i)return;this.error=r?.name==="AbortError"?"Request timed out":r?.message??String(r),this.nextAllowed=Date.now()+this.retryDelay}finally{clearTimeout(n),this.abort===i&&(this.abort=void 0,this.loading=!1,this.inflight=!1,this.onChange(),this.queued&&this.schedule())}}};function B([o,t],e){switch((e%360+360)%360){case 90:return[-t,o];case 180:return[-o,-t];case 270:return[t,-o];default:return[o,t]}}function Ke(o,t){let e=[B([o.minX,o.minY],t),B([o.maxX,o.minY],t),B([o.maxX,o.maxY],t),B([o.minX,o.maxY],t)];return{minX:Math.min(...e.map(i=>i[0])),minY:Math.min(...e.map(i=>i[1])),maxX:Math.max(...e.map(i=>i[0])),maxY:Math.max(...e.map(i=>i[1]))}}function xi(o,t,e,i=.04){let n=Math.max(1,o.maxX-o.minX),r=Math.max(1,o.maxY-o.minY),s=(o.minX+o.maxX)/2,c=(o.minY+o.maxY)/2,a=t>0&&e>0?t/e:n/r,d=n*(1+i*2),p=r*(1+i*2);return d/p>a?p=d/a:d=p*a,{x:s-d/2,y:c-p/2,w:d,h:p}}var re=(o,t)=>t>0?t/o.w:1;function wi(o,t,e){let i=re(o,t);return[(e[0]-o.x)*i,(e[1]-o.y)*i]}function At(o,t,e){let i=re(o,t);return[e[0]/i+o.x,e[1]/i+o.y]}function xe(o,t,e,i,n,r){let s=Math.min(r,Math.max(n,o.w/e)),c=s/o.w,a=At(o,t,i);return{x:a[0]-(a[0]-o.x)*c,y:a[1]-(a[1]-o.y)*c,w:s,h:o.h*c}}function Mt(o,t,e,i){let n=re(o,t);return{...o,x:o.x-e/n,y:o.y-i/n}}function $i(o,t){let e=Math.min(t.maxX,Math.max(t.minX,o.x+o.w/2)),i=Math.min(t.maxY,Math.max(t.minY,o.y+o.h/2));return{...o,x:e-o.w/2,y:i-o.h/2}}function ki(o,t,e){if(!(t>0&&e>0))return o;let i=o.w*(e/t),n=o.y+o.h/2;return{...o,y:n-i/2,h:i}}var Rt=["blue","green","amber","purple","cyan","deep-orange","pink","light-green","indigo","teal","lime","orange","light-blue","brown"],ae=o=>`var(--${Rt[(Math.abs(o)-1+Rt.length)%Rt.length]}-color)`,Ho=8,Io=6,we=5,zi=200,Si=100,No=o=>o.replace(/[^a-z0-9:_-]/gi,""),se=class extends z{constructor(){super();this._pointers=new Map;this._onDown=e=>{if(!this._view||!this.model||e.button>0||e.target.closest?.(".overlay-control"))return;e.currentTarget.setPointerCapture?.(e.pointerId);let i=this._local(e);if(this._pointers.set(e.pointerId,i),this._pointers.size===2){let[r,s]=[...this._pointers.values()];this._draft=void 0,this._gesture={kind:"pinch",start:i,last:[(r[0]+s[0])/2,(r[1]+s[1])/2],dist:Math.hypot(r[0]-s[0],r[1]-s[1]),moved:!0};return}if(this.mode==="zone"){let r=this._toMm(i),s=Et(this.zones,r);if(s>=0){this._gesture={kind:"move",start:i,last:i,moved:!1,index:s,origin:this.zones[s],grab:r};return}}let n=this.lineTool||this.mode==="zone"&&this.zones.length<this.maxZones;this._gesture={kind:n?"draw":"tap",start:i,last:i,moved:!1}};this._onMove=e=>{let i=this._gesture;if(!i||!this._pointers.has(e.pointerId))return;let n=this._local(e);if(this._pointers.set(e.pointerId,n),i.kind==="pinch"&&this._pointers.size>=2){let[r,s]=[...this._pointers.values()],c=[(r[0]+s[0])/2,(r[1]+s[1])/2],a=Math.hypot(r[0]-s[0],r[1]-s[1]),d=Mt(this._view,this._size[0],c[0]-i.last[0],c[1]-i.last[1]);i.dist&&a>0&&(d=xe(d,this._size[0],a/i.dist,c,...this._limits())),this._setView(d),i.last=c,i.dist=a,e.preventDefault();return}if(!(!i.moved&&Math.hypot(n[0]-i.start[0],n[1]-i.start[1])<Io)){if(i.moved=!0,i.kind==="move"&&i.origin&&i.grab&&i.index!==void 0){let r=this._toMm(n),s=r[0]-i.grab[0],c=r[1]-i.grab[1],a=i.origin;this._edit={index:i.index,zone:[a[0]+s,a[1]+c,a[2]+s,a[3]+c]}}else if(i.kind==="resize"&&i.fixed&&i.index!==void 0)this._edit={index:i.index,zone:St(i.fixed,this._toMm(n),zi)};else if(i.kind==="draw")this._draft=[this._toContent(i.start),this._toContent(n)];else{if(i.kind==="tap"&&(i.kind="pan"),!this.zoomed&&e.pointerType==="touch")return;this._setView(Mt(this._view,this._size[0],n[0]-i.last[0],n[1]-i.last[1]))}i.last=n}};this._onUp=e=>{let i=this._gesture;if(this._pointers.delete(e.pointerId),!!i){if(i.kind==="pinch"){if(this._pointers.size===0)this._gesture=void 0;else{let[n]=[...this._pointers.values()];this._gesture={kind:"pan",start:n,last:n,moved:!0}}return}if(this._gesture=void 0,e.type==="pointercancel"){this._draft=void 0,this._edit=void 0;return}if(i.kind==="move"||i.kind==="resize"){let n=this._edit;this._edit=void 0,i.moved&&n&&this._emit("zones-change",{zones:this.zones.map((r,s)=>s===n.index?n.zone:r)});return}if(i.kind==="draw"&&i.moved&&this._draft){let[n,r]=this._draft;if(this._draft=void 0,this.lineTool){this._emit("line-change",{line:[O(this.model,n[0],n[1]),O(this.model,r[0],r[1])]});return}let s=zt(this.model,n,r);s[2]-s[0]>=200&&s[3]-s[1]>=200&&this._emit("zones-change",{zones:[...this.zones,s]});return}i.moved||this._tap(i.start)}};this._onWheel=e=>{if(!this._view||!(e.ctrlKey||e.metaKey))return;e.preventDefault();let i=Math.exp(-e.deltaY*(e.deltaMode===1?.05:.0025));this._setView(xe(this._view,this._size[0],i,this._local(e),...this._limits()))};this._onDblClick=e=>{!this._view||this.mode==="zone"||this._setView(xe(this._view,this._size[0],2,this._local(e),...this._limits()))};this.mode="all",this.rooms=[],this.selected=[],this.zones=[],this.lineTool=!1,this.maxZones=we,this.zoneClass="",this.lines=[],this.areas=[],this.extraRotation=0,this.insetBottom=0,this.showPath=!0,this.showRestrictions=!0,this.showLabels=!0,this.furniture=[],this.carpets=[],this.obstacles=[],this.labels={zoomIn:"+",zoomOut:"-",fit:"Fit",deleteZone:"x",editZone:"Zone"},this._size=[0,0],this.addEventListener("pointermove",this._onMove),this.addEventListener("pointerup",this._onUp),this.addEventListener("pointercancel",this._onUp)}connectedCallback(){super.connectedCallback(),this._ro=new ResizeObserver(([e])=>{let{width:i,height:n}=e.contentRect;if(i===this._size[0]&&n===this._size[1])return;let r=!(this._size[0]>0);this._size=[i,n],this._view&&!r?this._view=ki(this._view,i,n):this._fit()}),this._ro.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this._ro?.disconnect()}get rotation(){return(((this.model?.rotation??0)+(this.extraRotation||0))%360+360)%360}get _world(){return this.model?Ke(this.model.bounds,this.rotation):void 0}get preferredAspect(){let e=this._world;return e?Math.min(1.8,Math.max(.8,(e.maxX-e.minX)/Math.max(1,e.maxY-e.minY))):1.25}willUpdate(e){e.has("insetBottom")&&e.get("insetBottom")!==void 0&&this._fit(),(e.has("model")||e.has("extraRotation"))&&(this.model?`${this.model.kind}:${this.rotation}:${Math.round(this.model.bounds.minX/50)}:${Math.round(this.model.bounds.maxY/50)}`:"")!==this._fitted&&this._fit()}fit(){this._fit()}zoom(e){this._view&&this._setView(xe(this._view,this._size[0],e,[this._size[0]/2,this._size[1]/2],...this._limits()))}_fitView(){let e=this._world,[i,n]=this._size;if(!e||!(i>0))return;let r=Math.min(this.insetBottom||0,n*.4),s=xi(e,i,n-r);return{...s,h:n*(s.w/i)}}_fit(){let e=this._fitView();e&&(this._view=e,this._fitted=this.model?`${this.model.kind}:${this.rotation}:${Math.round(this.model.bounds.minX/50)}:${Math.round(this.model.bounds.maxY/50)}`:"")}_limits(){let e=this._fitView()?.w??this._view?.w??1;return[e/Ho,e]}_setView(e){let i=this._world;this._view=i?$i(e,i):e}get zoomed(){return!this._view||!this._world?!1:this._view.w<this._limits()[1]*.98}_local(e){let i=this.getBoundingClientRect();return[e.clientX-i.left,e.clientY-i.top]}_toContent(e){return B(At(this._view,this._size[0],e),-this.rotation)}_toScreen(e){return wi(this._view,this._size[0],B(e,this.rotation))}get _shownZones(){if(this.mode!=="zone")return[];let e=this._edit;return e?this.zones.map((i,n)=>n===e.index?e.zone:i):this.zones}_toMm(e){let i=this._toContent(e);return O(this.model,i[0],i[1])}_corners(e){let i=[[e[0],e[1]],[e[2],e[1]],[e[2],e[3]],[e[0],e[3]]];return{mm:i,screen:i.map(n=>this._toScreen(k(this.model,n[0],n[1])))}}_handleCorner(e){return e.reduce((i,n,r)=>n[0]+n[1]>e[i][0]+e[i][1]?r:i,0)}_onHandleDown(e,i){if(e.button>0)return;e.stopPropagation(),e.preventDefault(),e.currentTarget.setPointerCapture?.(e.pointerId);let{mm:n,screen:r}=this._corners(this.zones[i]),s=n[(this._handleCorner(r)+2)%4],c=this._local(e);this._pointers.set(e.pointerId,c),this._gesture={kind:"resize",start:c,last:c,moved:!1,index:i,fixed:s}}_onHandleKey(e,i){let r={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!r)return;e.preventDefault();let s=this.zones[i],{mm:c,screen:a}=this._corners(s),d=this._handleCorner(a),p=this._toMm(a[d]),u=this._toMm([a[d][0]+r[0]*20,a[d][1]+r[1]*20]),f=Math.hypot(u[0]-p[0],u[1]-p[1])||1,g=[Math.round((u[0]-p[0])/f*Si),Math.round((u[1]-p[1])/f*Si)],h=e.shiftKey?[s[0]+g[0],s[1]+g[1],s[2]+g[0],s[3]+g[1]]:St(c[(d+2)%4],[c[d][0]+g[0],c[d][1]+g[1]],zi);this._emit("zones-change",{zones:this.zones.map((v,b)=>b===i?h:v)})}_tap(e){let i=this.model,n=this._toContent(e);if(this.mode==="spot"||this.mode==="goto"){this._emit("point-change",{point:O(i,n[0],n[1])});return}let r=this._lineAt(e);if(r>=0){this._emit("line-tap",{index:r});return}let s=O(i,n[0],n[1]),c=this.areas.findIndex(d=>Et([d.zone],s)>=0);if(c>=0){this._emit("area-tap",{index:c});return}if(this.mode==="zone")return;let a=gi(i,n[0],n[1]);a!==void 0&&!this.rooms.find(d=>d.id===a)?.hidden&&this._emit("room-tap",{id:a})}_lineAt(e){let i=-1,n=14;return this.lines.forEach((r,s)=>{let c=this._toScreen(k(this.model,r[0],r[1])),a=this._toScreen(k(this.model,r[2],r[3])),d=a[0]-c[0],p=a[1]-c[1],u=Math.max(0,Math.min(1,((e[0]-c[0])*d+(e[1]-c[1])*p)/(d*d+p*p||1))),f=Math.hypot(e[0]-c[0]-u*d,e[1]-c[1]-u*p);f<n&&([i,n]=[s,f])}),i}_emit(e,i){this.dispatchEvent(new CustomEvent(e,{detail:i,bubbles:!0,composed:!0}))}updated(){this.setAttribute("mode",this.mode),this.toggleAttribute("interactive",this.lineTool||this.mode==="zone"||this.mode==="spot"||this.mode==="goto"||this.zoomed)}render(){let e=this.model,i=this._view;if(!e||!i)return l``;let n=this.rotation;return l`
      <svg
        class="map"
        viewBox="${i.x} ${i.y} ${i.w} ${i.h}"
        preserveAspectRatio="xMidYMid meet"
        @pointerdown=${this._onDown}
        @wheel=${this._onWheel}
        @dblclick=${this._onDblClick}
        aria-hidden="true"
      >
        <g transform="rotate(${n})">${e.kind==="vector"?this._vector(e):this._image(e)}${this._overlays(e)}</g>
      </svg>
      ${this._labels(e)}
      <div class="controls overlay-control">
        <button @click=${()=>this.zoom(1.6)} aria-label=${this.labels.zoomIn} title=${this.labels.zoomIn}><ha-icon icon="mdi:plus"></ha-icon></button>
        <button @click=${()=>this.zoom(1/1.6)} aria-label=${this.labels.zoomOut} title=${this.labels.zoomOut}><ha-icon icon="mdi:minus"></ha-icon></button>
        <button @click=${()=>this.fit()} aria-label=${this.labels.fit} title=${this.labels.fit}><ha-icon icon="mdi:fit-to-screen-outline"></ha-icon></button>
      </div>
    `}_vector(e){let i=e.pixelSize,n=new Set(this.selected),r=new Set(this.rooms.filter(c=>c.hidden).map(c=>c.id)),s=c=>c.join(" ");return x`
      <g transform="scale(${i})" shape-rendering="crispEdges">
        <path class="floor" d=${e.floor}></path>
        ${e.segments.map(c=>x`<path class="room ${n.has(c.id)?"selected":""} ${r.has(c.id)?"hidden-room":""}" style="--room-color:${ae(c.id)}" d=${c.d}></path>`)}
        <path class="walls" d=${e.walls}></path>
      </g>
      ${this._extras(e)}
      ${this.showRestrictions?x`
          ${e.noGo.map(c=>x`<polygon class="nogo" vector-effect="non-scaling-stroke" points=${s(c)}></polygon>`)}
          ${e.noMop.map(c=>x`<polygon class="nomop" vector-effect="non-scaling-stroke" points=${s(c)}></polygon>`)}
          ${e.virtualWalls.map(c=>x`<line class="vwall" vector-effect="non-scaling-stroke" x1=${c[0]} y1=${c[1]} x2=${c[2]} y2=${c[3]}></line>`)}`:m}
      ${e.activeZones.map(c=>x`<polygon class="active-zone" vector-effect="non-scaling-stroke" points=${s(c)}></polygon>`)}
      ${this.showPath&&e.paths.length?this._path(e.paths):m}
      ${e.charger?this._charger(e.charger.x,e.charger.y,this._markerScale(15,9)):m}
      ${e.robot?this._robot(e.robot.x,e.robot.y,e.robot.angle,this._markerScale(17,10)):m}
    `}_path(e){let i=ui(e);return i?x`<path class="path" vector-effect="non-scaling-stroke" d=${i}></path>`:m}_extras(e){let i=n=>{let r=[];for(let s=0;s+1<n.length;s+=2)r.push(...k(e,n[s],n[s+1]));return r.join(" ")};return x`
      ${this.carpets.map(n=>x`<polygon class="carpet" vector-effect="non-scaling-stroke" points=${i(n)}></polygon>`)}
      ${this.furniture.map(n=>x`<polygon class="furniture" vector-effect="non-scaling-stroke" points=${i(bi(n.x,n.y,n.w,n.h,n.angle).flat())}>${n.type?x`<title>${n.type}</title>`:m}</polygon>`)}`}_image(e){return x`<image href=${e.url} x="0" y="0" width=${e.width} height=${e.height}></image>`}_markerScale(e,i){let n=e*re(this._view,this._size[0]);return n>=i?1:i/Math.max(n,.001)}_charger(e,i,n){return x`
      <g transform="translate(${e} ${i}) rotate(${-this.rotation}) scale(${n})">
        <circle class="charger-base" vector-effect="non-scaling-stroke" r="15"></circle>
        <path class="charger-bolt" transform="translate(-9 -9) scale(0.75)" d="M7,2V13H10V22L17,10H13L17,2H7Z"></path>
      </g>`}_robot(e,i,n,r){return x`
      <g transform="translate(${e} ${i}) rotate(${n}) scale(${r})">
        <circle class="robot-body" vector-effect="non-scaling-stroke" r="17"></circle>
        <circle class="robot-lidar" cx="0" cy="-8" r="5.5"></circle>
      </g>`}_overlays(e){let i=this.areas.map(a=>x`<polygon class="area ${a.cls}" vector-effect="non-scaling-stroke" points=${je(e,a.zone).join(" ")}></polygon>`),n=this.lines.map((a,d)=>{let[p,u]=[k(e,a[0],a[1]),k(e,a[2],a[3])];return x`<line class="vwall ${this.selectedLine===d?"picked":""}" vector-effect="non-scaling-stroke" x1=${p[0]} y1=${p[1]} x2=${u[0]} y2=${u[1]}></line>`}),r=this._shownZones.map((a,d)=>x`<polygon class="zone ${this.zoneClass} ${this._edit?.index===d?"editing":""}" vector-effect="non-scaling-stroke" points=${je(e,a).join(" ")}></polygon>`),s=x``,c=this._draft??(this.line&&this.line.map(a=>k(e,a[0],a[1])));if(this.lineTool&&c)return x`${i}${n}<line class="split-line" vector-effect="non-scaling-stroke" x1=${c[0][0]} y1=${c[0][1]} x2=${c[1][0]} y2=${c[1][1]}></line>`;if(this._draft){let a=zt(e,this._draft[0],this._draft[1]);s=x`<polygon class="zone draft" vector-effect="non-scaling-stroke" points=${je(e,a).join(" ")}></polygon>`}return x`${i}${n}${r}${s}`}_labels(e){let i=this._view,n=re(i,this._size[0]),r=new Map(this.selected.map((u,f)=>[u,f+1])),s=new Map;if(e.kind==="vector")for(let u of e.segments)s.set(u.id,{mid:u.mid,size:u.size});else for(let u of e.rooms)s.set(u.id,{mid:u.mid});let c=this.showLabels?this.rooms.map(u=>{let f=s.get(u.id);if(!f||u.hidden)return m;let[g,h]=this._toScreen(f.mid);if(g<-40||h<-20||g>this._size[0]+40||h>this._size[1]+20)return m;let v=r.get(u.id);if(e.kind==="image"&&!v)return m;let b=this.rotation%180?f.size?.[1]:f.size?.[0],M=(b?b*n:999)>70,q=u.icon&&/^mdi:[a-z0-9-]+$/.test(u.icon)?u.icon:"mdi:home-outline";return l`<div class="label ${M||v?"":"icon-only"}" style="left:${g}px;top:${h}px;--room-color:${ae(u.id)}">
            ${v?l`<span class="order">${v}</span>`:l`<ha-icon icon=${No(q)}></ha-icon>`}
            ${M?l`<span class="name">${u.name}</span>`:m}
          </div>`}):[],a=this._shownZones.map((u,f)=>{let{screen:g}=this._corners(u),h=g.reduce((b,$)=>$[0]-$[1]>b[0]-b[1]?$:b),v=g[this._handleCorner(g)];return l`<button
          class="zone-delete overlay-control"
          style="left:${h[0]}px;top:${h[1]}px"
          aria-label=${this.labels.deleteZone}
          title=${this.labels.deleteZone}
          @pointerdown=${b=>b.stopPropagation()}
          @click=${()=>this._emit("zones-change",{zones:this.zones.filter((b,$)=>$!==f)})}
        ><ha-icon icon="mdi:close"></ha-icon></button>
        <button
          class="zone-handle overlay-control"
          style="left:${v[0]}px;top:${v[1]}px"
          aria-label=${this.labels.editZone}
          title=${this.labels.editZone}
          @pointerdown=${b=>this._onHandleDown(b,f)}
          @keydown=${b=>this._onHandleKey(b,f)}
        ><ha-icon icon="mdi:arrow-top-left-bottom-right"></ha-icon></button>`}),d=l``;if(this.point&&(this.mode==="spot"||this.mode==="goto")){let[u,f]=this._toScreen(k(e,this.point[0],this.point[1]));d=l`<ha-icon class="pin" style="left:${u}px;top:${f}px" icon=${this.mode==="goto"?"mdi:map-marker":"mdi:map-marker-radius"}></ha-icon>`}let p=this.mode==="all"||this.mode==="rooms"?this.obstacles.map(u=>{let[f,g]=this._toScreen(k(e,u.x,u.y));if(f<0||g<0||f>this._size[0]||g>this._size[1])return m;let h=[u.type,u.room].filter(Boolean).join(", ");return l`<button
            class="obstacle overlay-control ${u.ignored?"ignored":""}"
            style="left:${f}px;top:${g}px"
            aria-label=${h}
            title=${h}
            @pointerdown=${v=>v.stopPropagation()}
            @click=${v=>this._emit("obstacle-tap",{id:u.id,anchor:v.currentTarget,keyboard:v.detail===0})}
          ><ha-icon icon=${u.picture?"mdi:camera-outline":"mdi:alert-outline"}></ha-icon></button>`}):[];return l`<div class="labels">${p}${c}${d}${a}</div>`}};se.properties={model:{attribute:!1},mode:{attribute:!1},rooms:{attribute:!1},selected:{attribute:!1},zones:{attribute:!1},lineTool:{attribute:!1},maxZones:{attribute:!1},zoneClass:{attribute:!1},lines:{attribute:!1},selectedLine:{attribute:!1},areas:{attribute:!1},line:{attribute:!1},point:{attribute:!1},extraRotation:{attribute:!1},insetBottom:{attribute:!1},showPath:{attribute:!1},showRestrictions:{attribute:!1},showLabels:{attribute:!1},furniture:{attribute:!1},carpets:{attribute:!1},obstacles:{attribute:!1},labels:{attribute:!1},_view:{state:!0},_draft:{state:!0},_edit:{state:!0},_size:{state:!0}},se.styles=E`
    :host {
      display: block;
      position: relative;
      overflow: hidden;
      user-select: none;
      -webkit-user-select: none;
      touch-action: pan-y;
      border-radius: var(--ha-border-radius-lg, 12px);
      --map-accent: var(--card-accent, var(--primary-color));
    }
    :host([interactive]) {
      touch-action: none;
    }
    svg.map {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      display: block;
    }
    .floor {
      fill: var(--disabled-color, #bdbdbd);
      opacity: 0.45;
    }
    .walls {
      fill: var(--primary-text-color);
      opacity: 0.55;
    }
    .room {
      fill: var(--room-color);
      opacity: 0.4;
      transition: opacity var(--ha-animation-duration-fast, 150ms) ease-in-out;
    }
    :host([mode="rooms"]) .room {
      opacity: 0.22;
    }
    :host([mode="rooms"]) .room.selected,
    .room.selected {
      opacity: 0.8;
    }
    .room.hidden-room {
      opacity: 0.08;
    }
    .room.current {
      opacity: 0.6;
    }
    /* Cleaning path: white, like the Dreame app; themes can change it with --dreame-card-path-color */
    .path {
      fill: none;
      stroke: var(--dreame-card-path-color, var(--dreame-vacuum-card-path-color, #fff));
      stroke-opacity: 0.9;
      stroke-width: 1.5;
      stroke-linejoin: round;
      stroke-linecap: round;
    }
    .carpet {
      fill: var(--primary-text-color);
      fill-opacity: 0.07;
      stroke: var(--primary-text-color);
      stroke-opacity: 0.3;
      stroke-width: 1;
      stroke-dasharray: 3 2;
    }
    .furniture {
      fill: var(--card-background-color, #fff);
      fill-opacity: 0.55;
      stroke: var(--primary-text-color);
      stroke-opacity: 0.35;
      stroke-width: 1;
      stroke-linejoin: round;
    }
    /* Obstacle markers: warning when the robot avoids them, grey when ignored */
    .obstacle {
      position: absolute;
      transform: translate(-50%, -50%);
      pointer-events: auto;
      width: 22px;
      height: 22px;
      padding: 0;
      border: 2px solid var(--card-background-color, #fff);
      border-radius: 50%;
      box-sizing: border-box;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      background: var(--warning-color, #ffa600);
      color: var(--text-primary-color, #fff);
      --mdc-icon-size: 12px;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
    }
    .obstacle.ignored {
      background: var(--state-inactive-color, #9e9e9e);
    }
    .obstacle::before {
      content: "";
      position: absolute;
      inset: -9px;
    }
    .obstacle:focus-visible {
      outline: 2px solid var(--map-accent);
      outline-offset: 2px;
    }
    .nogo {
      fill: var(--error-color, #db4437);
      fill-opacity: 0.14;
      stroke: var(--error-color, #db4437);
      stroke-width: 1.5;
    }
    .nomop {
      fill: var(--info-color, #039be5);
      fill-opacity: 0.14;
      stroke: var(--info-color, #039be5);
      stroke-width: 1.5;
    }
    .vwall {
      stroke: var(--error-color, #db4437);
      stroke-width: 2.5;
      stroke-linecap: round;
    }
    .active-zone {
      fill: var(--map-accent);
      fill-opacity: 0.12;
      stroke: var(--map-accent);
      stroke-width: 1.5;
      stroke-dasharray: 4 3;
    }
    .zone {
      fill: var(--map-accent);
      fill-opacity: 0.18;
      stroke: var(--map-accent);
      stroke-width: 2;
    }
    .vwall.picked {
      stroke: var(--map-accent);
      stroke-width: 5;
    }
    .area {
      stroke-width: 1.5;
      stroke-dasharray: 4 3;
      fill-opacity: 0.15;
    }
    .area.detected {
      fill: var(--brown-color, #795548);
      stroke: var(--brown-color, #795548);
    }
    .area.ignored {
      fill: none;
      stroke: var(--secondary-text-color);
    }
    .area.nogo,
    .zone.nogo {
      fill: var(--error-color, #db4437);
      stroke: var(--error-color, #db4437);
    }
    .area.nomop,
    .zone.nomop {
      fill: var(--blue-color, #2196f3);
      stroke: var(--blue-color, #2196f3);
    }
    .area.carpet,
    .zone.carpet {
      fill: var(--brown-color, #795548);
      stroke: var(--brown-color, #795548);
    }
    .split-line {
      stroke: var(--map-accent);
      stroke-width: 3;
      stroke-dasharray: 6 4;
      stroke-linecap: round;
    }
    .zone.draft,
    .zone.editing {
      stroke-dasharray: 5 4;
    }
    :host([mode="zone"]) .zone {
      cursor: move;
    }
    .charger-base {
      fill: var(--card-background-color, #fff);
      stroke: var(--success-color, #43a047);
      stroke-width: 2;
    }
    .charger-bolt {
      fill: var(--success-color, #43a047);
    }
    .robot-body {
      fill: var(--card-background-color, #fff);
      stroke: var(--map-accent);
      stroke-width: 2.5;
    }
    .robot-lidar {
      fill: var(--map-accent);
    }
    .labels {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }
    .label {
      position: absolute;
      transform: translate(-50%, -50%);
      display: flex;
      align-items: center;
      gap: 4px;
      max-width: 140px;
      padding: 2px 8px 2px 4px;
      box-sizing: border-box;
      border-radius: var(--ha-border-radius-pill, 9999px);
      background: var(--card-background-color, #fff);
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.18);
      font-size: var(--ha-font-size-xs, 10px);
      font-weight: var(--ha-font-weight-medium, 500);
      line-height: 16px;
      color: var(--primary-text-color);
      white-space: nowrap;
      --mdc-icon-size: 14px;
    }
    .label.icon-only {
      padding: 2px;
    }
    .label .name {
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .label ha-icon {
      flex: none;
      color: var(--room-color);
    }
    .label .order {
      flex: none;
      min-width: 16px;
      height: 16px;
      padding: 0 3px;
      box-sizing: border-box;
      border-radius: var(--ha-border-radius-pill, 9999px);
      background: var(--map-accent);
      color: var(--text-primary-color, #fff);
      text-align: center;
      font-size: 10px;
      line-height: 16px;
    }
    .pin {
      position: absolute;
      transform: translate(-50%, -100%);
      color: var(--map-accent);
      --mdc-icon-size: 32px;
      filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.3));
    }
    .zone-delete {
      position: absolute;
      transform: translate(-50%, -50%);
      pointer-events: auto;
      width: 28px;
      height: 28px;
      border-radius: 50%;
      border: none;
      padding: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      background: var(--map-accent);
      color: var(--text-primary-color, #fff);
      --mdc-icon-size: 16px;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
    }
    /* Resize handle: 28 px visible, 44 px to touch */
    .zone-handle {
      position: absolute;
      transform: translate(-50%, -50%);
      pointer-events: auto;
      touch-action: none;
      width: 28px;
      height: 28px;
      border-radius: 50%;
      border: 2px solid var(--map-accent);
      padding: 0;
      box-sizing: border-box;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: nwse-resize;
      background: var(--card-background-color, #fff);
      color: var(--map-accent);
      --mdc-icon-size: 16px;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
    }
    .zone-handle::before,
    .zone-delete::before {
      content: "";
      position: absolute;
      inset: -8px;
    }
    .zone-handle:focus-visible,
    .zone-delete:focus-visible {
      outline: 2px solid var(--primary-text-color);
      outline-offset: 2px;
    }
    .controls {
      position: absolute;
      top: var(--ha-space-2, 8px);
      right: var(--ha-space-2, 8px);
      display: flex;
      flex-direction: column;
      gap: var(--ha-space-1, 4px);
    }
    .controls button {
      width: 36px;
      height: 36px;
      border-radius: var(--ha-border-radius-md, 8px);
      border: var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color, #e0e0e0));
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      padding: 0;
      --mdc-icon-size: 20px;
    }
    .controls button:hover {
      background: color-mix(in srgb, var(--primary-text-color) 6%, var(--card-background-color, #fff));
    }
    .controls button:focus-visible {
      outline: 2px solid var(--map-accent);
      outline-offset: 1px;
    }
    @media (prefers-reduced-motion: reduce) {
      .room {
        transition: none;
      }
    }
  `;var A=typeof HTMLElement<"u"&&"showPopover"in HTMLElement.prototype;function Do(o,t,e){let i=t.getBoundingClientRect(),n=8,r=4,s=Math.min(Math.max(i.width,e),window.innerWidth-n*2),c=Math.min(Math.max(n,i.right-s),window.innerWidth-s-n),a=window.innerHeight-i.bottom-r-n,d=i.top-r-n;o.style.left=`${Math.max(n,Math.min(c,i.left))}px`,o.style.width=`${s}px`,o.scrollHeight<=a||a>=d?(o.style.top=`${i.bottom+r}px`,o.style.bottom="auto",o.style.maxHeight=`${Math.max(120,a)}px`):(o.style.top="auto",o.style.bottom=`${window.innerHeight-i.top+r}px`,o.style.maxHeight=`${Math.max(120,d)}px`)}var W=class{constructor(t,e,i=260){this.host=t;this.cls=e;this.minWidth=i;this.closedAt=0;this.keyboard=!1;this.onToggle=t=>{t.newState==="closed"&&this.key&&this.closed()};this.onScroll=t=>{let e=this.el;e&&t.composedPath().includes(e)||this.close()};this.onResize=()=>this.close();this.onKey=t=>{this.keyboard=!0;let e=[...t.currentTarget.querySelectorAll('[role="option"]')],i=e.indexOf(this.host.renderRoot.activeElement),n=-1;t.key==="ArrowDown"?n=(i+1)%e.length:t.key==="ArrowUp"?n=(i-1+e.length)%e.length:t.key==="Home"?n=0:t.key==="End"?n=e.length-1:t.key==="Tab"&&this.close(),n>=0&&e.length&&(t.preventDefault(),e[n].focus())};t.addController(this)}get el(){return this.host.renderRoot.querySelector(`.${this.cls}`)}open(t,e,i){if(this.key===t){this.close();return}this.key=t,this.anchor=e,this.keyboard=i,this.host.requestUpdate()}close(){let t=this.el;t?.matches(":popover-open")&&t.hidePopover(),this.key&&this.closed()}hostUpdated(){let t=this.el;if(!t||!A)return;let e=t.matches(":popover-open");if(this.key&&this.anchor?.isConnected&&!e){t.showPopover(),Do(t,this.anchor,this.minWidth);let i=t.querySelector('[aria-selected="true"]')??t.querySelector('[role="option"]');i?.focus({preventScroll:!0}),i?.scrollIntoView({block:"nearest"}),window.addEventListener("scroll",this.onScroll,!0),window.addEventListener("resize",this.onResize)}else!this.key&&e&&t.hidePopover()}hostDisconnected(){this.close()}render(t,e,i){return A?l`<div class=${this.cls} popover="auto" role=${e} aria-label=${i} @toggle=${this.onToggle} @keydown=${this.onKey}>${t}</div>`:m}closed(){window.removeEventListener("scroll",this.onScroll,!0),window.removeEventListener("resize",this.onResize);let t=this.anchor,e=this.host.renderRoot,i=!!e.activeElement?.closest?.(`.${this.cls}`);this.key=void 0,this.anchor=void 0,this.closedAt=Date.now(),this.host.requestUpdate(),i&&this.keyboard&&t?.isConnected?t.focus({preventScroll:!0}):i&&e.activeElement.blur()}};function Y(o){return t=>{(t.key==="Enter"||t.key===" ")&&(t.preventDefault(),o())}}function ce(o,t,e){let i=()=>o.moreInfo(t.entity_id);return l`<div class="row-head" role="button" tabindex="0" @click=${i} @keydown=${Y(i)} aria-label=${`${e}: ${o.t("common.more_info")}`}>
    <ha-state-icon class="row-icon" .hass=${o.hass} .stateObj=${t}></ha-state-icon>
    <span class="row-name">${e}</span>
  </div>`}function X(o,t,e={}){let i=o.st(t);if(!t||!i)return m;let n=t.split(".")[0],r=e.label??o.label(t,e.roomName);switch(n){case"select":return N(i)?l`<div class="row">${ce(o,i,r)}${Tt(o,i,r)}</div>`:m;case"switch":return _(i)?l`<div class="row">${ce(o,i,r)}${Lo(o,i,r)}</div>`:m;case"number":return _(i)?l`<div class="row">${ce(o,i,r)}${Ct(o,i,r)}</div>`:m;case"button":return i.state!=="unavailable"?l`<div class="row">${ce(o,i,r)}${Vo(o,i,r,!!e.confirm)}</div>`:m;case"time":return _(i)?l`<div class="row">${ce(o,i,r)}${Uo(o,i,r)}</div>`:m;case"sensor":case"binary_sensor":return _(i)?l`<div class="row">${ce(o,i,r)}<span class="row-value">${o.fmt(i)}</span></div>`:m;default:return m}}function Ei(o,t,e=()=>({})){return t.map(i=>X(o,o.eid(i),e(i)))}function Ai(o,t){return t.some(e=>{let i=o.st(o.eid(e));if(!i)return!1;let n=i.entity_id.split(".")[0];return n==="select"?N(i):n==="button"?i.state!=="unavailable":_(i)})}function Tt(o,t,e,i="pill"){let n=o.value(t.entity_id)??t.state,r=t.attributes.options??[];if(A){let s=o.menuFor===t.entity_id;return l`<button
      class="${i}"
      aria-haspopup="listbox"
      aria-expanded=${s?"true":"false"}
      aria-label=${`${e}: ${o.fmt(t,n)}`}
      @click=${c=>o.openMenu(t.entity_id,c.currentTarget,c.detail===0)}
    >
      <span class="pill-value">${o.fmt(t,n)}</span>
      <ha-icon class="pill-chevron" icon=${s?"mdi:menu-up":"mdi:menu-down"}></ha-icon>
    </button>`}return l`<label class="${i}">
    <span class="pill-value">${o.fmt(t,n)}</span>
    <ha-icon class="pill-chevron" icon="mdi:menu-down"></ha-icon>
    <select
      aria-label=${e}
      .value=${n}
      @change=${s=>o.setOption(t.entity_id,s.target.value)}
    >
      ${r.map(s=>l`<option value=${s} ?selected=${s===n}>${o.fmt(t,s)}</option>`)}
    </select>
  </label>`}function Lo(o,t,e){let i=(o.value(t.entity_id)??t.state)==="on";return l`<button
    class="toggle ${i?"on":""}"
    role="switch"
    aria-checked=${i?"true":"false"}
    aria-label=${e}
    @click=${()=>o.setSwitch(t.entity_id,!i)}
  ><span class="toggle-thumb"></span></button>`}function Ct(o,t,e){let i=Number(t.attributes.min??0),n=Number(t.attributes.max??100),r=Number(t.attributes.step??1)||1,s=Number(o.value(t.entity_id)??t.state),c=t.attributes.unit_of_measurement?` ${t.attributes.unit_of_measurement}`:"",a=String(r).split(".")[1]?.length??0,d=Number.isFinite(s)?`${s.toFixed(a)}${c}`:t.state;if((n-i)/r>40)return l`<div class="slider">
      <input
        type="range"
        min=${i}
        max=${n}
        step=${r}
        .value=${String(s)}
        aria-label=${e}
        @change=${u=>o.stepNumber(t.entity_id,Number(u.target.value))}
      />
      <span class="slider-value">${d}</span>
    </div>`;let p=u=>o.stepNumber(t.entity_id,Math.min(n,Math.max(i,Math.round(u/r)*r)));return l`<div class="stepper" role="group" aria-label=${e}>
    <button aria-label="-" ?disabled=${s<=i} @click=${()=>p(s-r)}><ha-icon icon="mdi:minus"></ha-icon></button>
    <span class="stepper-value">${d}</span>
    <button aria-label="+" ?disabled=${s>=n} @click=${()=>p(s+r)}><ha-icon icon="mdi:plus"></ha-icon></button>
  </div>`}function Vo(o,t,e,i){return i&&o.confirming===t.entity_id?l`<div class="confirm">
      <button class="text-button" @click=${()=>o.confirm(void 0)}>${o.t("common.cancel")}</button>
      <button class="text-button strong" @click=${()=>{o.confirm(void 0),o.press(t.entity_id)}}>${o.t("common.confirm")}</button>
    </div>`:l`<button class="text-button" aria-label=${e} @click=${()=>i?o.confirm(t.entity_id):o.press(t.entity_id)}>
    <ha-icon icon="mdi:play"></ha-icon>
  </button>`}function Uo(o,t,e){let i=(o.value(t.entity_id)??t.state).slice(0,5);return l`<input
    class="time"
    type="time"
    aria-label=${e}
    .value=${i}
    @change=${n=>o.setTime(t.entity_id,`${n.target.value}:00`)}
  />`}var D=o=>Math.round(Number(o));function $e(o){let t=[o?.x0,o?.x1,o?.x2,o?.x3].map(D).filter(Number.isFinite),e=[o?.y0,o?.y1,o?.y2,o?.y3].map(D).filter(Number.isFinite);if(!(t.length<2||e.length<2))return[Math.min(...t),Math.min(...e),Math.max(...t),Math.max(...e)]}function qo(o){let t=[o?.x0,o?.y0,o?.x1,o?.y1].map(D);return t.every(Number.isFinite)?t:void 0}var le=(o,t)=>Array.isArray(o)?o.map(t).filter(e=>!!e):[];function Mi(o){return{walls:le(o?.virtual_walls,qo),zones:le(o?.no_go_areas,$e),noMops:le(o?.no_mopping_areas,$e)}}function Ri(o){return{carpets:le(o?.carpets,$e),ignored:le(o?.deleted_carpets,$e),detected:le(o?.detected_carpets,$e)}}function Ti(o){return{walls:o.walls.map(t=>t.map(D)),zones:o.zones.map(t=>t.map(D)),no_mops:o.noMops.map(t=>t.map(D))}}function Ci(o){return{carpets:o.carpets.map(t=>t.map(D)),deleted_carpets:o.ignored.map(t=>t.map(D))}}var Ze=(o,t,e=20)=>o.every((i,n)=>Math.abs(i-t[n])<=e);var Pi=[{name:"rooms",icon:"mdi:floor-plan",tools:["merge","split"]},{name:"zones",icon:"mdi:shape-square-plus",tools:["nogo","nomop","wall"]},{name:"carpets",icon:"mdi:rug",tools:["carpet"]},{name:"map",icon:"mdi:map-legend",tools:["map"]}],Oi={merge:"mdi:call-merge",split:"mdi:call-split",nogo:"mdi:cancel",nomop:"mdi:water-off-outline",wall:"mdi:wall",carpet:"mdi:rug",map:"mdi:map-legend"},jo=200,Be=class{constructor(t){this.host=t;this.rooms=[];this.hadCarpets=!1;this.dirty=!1}get locked(){let t=this.host.vacuum;return!t||S.has(t.state)}groupOf(t){return Pi.find(e=>t&&e.tools.includes(t))}open(t){if(this.dirty&&this.groupOf(t)!==this.groupOf(this.tool))return;this.tool=t,this.rooms=[],this.line=void 0,this.pickedWall=void 0,this.confirming=void 0,this.mapName=void 0;let e=this.host.mapCamera?.attributes;this.groupOf(t)?.name==="zones"&&!this.restr&&(this.restr=Mi(e)),t==="carpet"&&!this.carpets&&(this.carpets=Ri(e),this.hadCarpets=this.carpets.carpets.length>0),this.host.requestUpdate()}close(){this.tool=void 0,this.restr=void 0,this.carpets=void 0,this.dirty=!1,this.rooms=[],this.line=void 0,this.pickedWall=void 0,this.confirming=void 0,this.host.requestUpdate()}changed(){this.dirty=!0,this.confirming=void 0,this.host.requestUpdate()}get editable(){if(this.tool==="nogo")return this.restr?.zones;if(this.tool==="nomop")return this.restr?.noMops;if(this.tool==="carpet")return this.carpets?.carpets}mapProps(){let t=this.tool,e=this.restr,i=this.groupOf(t)?.name==="zones",n=[];e&&i&&(t!=="nogo"&&n.push(...e.zones.map(c=>({zone:c,cls:"nogo"}))),t!=="nomop"&&n.push(...e.noMops.map(c=>({zone:c,cls:"nomop"}))));let r=this.carpets;r&&t==="carpet"&&n.push(...r.detected.map(c=>({zone:c,cls:r.ignored.some(a=>Ze(a,c))?"ignored":"detected"})));let s=`edit.hint_${t==="split"&&this.rooms.length?"line":t}`;return this.locked?s="edit.hint_locked":t==="carpet"&&this.confirming==="apply"&&this.hadCarpets&&(s="edit.carpet_warning"),{mode:this.editable?"zone":t==="wall"?"all":"rooms",selected:t==="merge"||t==="split"?this.rooms:[],lineTool:t==="wall"||t==="split"&&this.rooms.length===1,line:t==="split"?this.line:void 0,zones:this.editable??[],zoneClass:t,lines:i&&e?e.walls:[],selectedLine:this.pickedWall,areas:n,hideRestrictions:i,hideCarpets:t==="carpet",hint:t==="map"?"":this.host.t(s)}}onRoomTap(t){if(this.tool==="merge")this.rooms=this.rooms.includes(t)?this.rooms.filter(e=>e!==t):[...this.rooms,t].slice(-2);else if(this.tool==="split")this.rooms=[t],this.line=void 0;else return;this.confirming=void 0,this.host.requestUpdate()}onLine(t){this.tool==="split"?(this.line=t,this.confirming=void 0,this.host.requestUpdate()):this.tool==="wall"&&this.restr&&Math.hypot(t[1][0]-t[0][0],t[1][1]-t[0][1])>=jo&&(this.restr.walls=[...this.restr.walls,[...t[0],...t[1]]],this.pickedWall=void 0,this.changed())}onZones(t){if(this.tool==="nogo"&&this.restr)this.restr.zones=t;else if(this.tool==="nomop"&&this.restr)this.restr.noMops=t;else if(this.tool==="carpet"&&this.carpets)this.carpets.carpets=t;else return;this.changed()}onLineTap(t){this.tool==="wall"&&(this.pickedWall=this.pickedWall===t?void 0:t,this.host.requestUpdate())}onAreaTap(t){let e=this.carpets;if(this.tool!=="carpet"||!e)return;let i=e.detected[t];i&&(e.ignored=e.ignored.some(n=>Ze(n,i))?e.ignored.filter(n=>!Ze(n,i)):[...e.ignored,i],this.changed())}deleteWall(){!this.restr||this.pickedWall===void 0||(this.restr.walls=this.restr.walls.filter((t,e)=>e!==this.pickedWall),this.pickedWall=void 0,this.changed())}get ready(){return this.locked?!1:this.tool==="merge"?this.rooms.length===2:this.tool==="split"?this.rooms.length===1&&!!this.line:this.dirty}async apply(){this.confirming=void 0;let t=this.host.vacuumId,e=this.groupOf(this.tool)?.name,i=!1;this.tool==="merge"?i=await this.host.call(y,"vacuum_merge_segments",{entity_id:t,segments:this.rooms}):this.tool==="split"&&this.line?i=await this.host.call(y,"vacuum_split_segments",{entity_id:t,segment:this.rooms[0],line:[...this.line[0],...this.line[1]]}):e==="zones"&&this.restr?i=await this.host.call(y,"vacuum_set_restricted_zone",{entity_id:t,...Ti(this.restr)}):this.tool==="carpet"&&this.carpets&&(i=await this.host.call(y,"vacuum_set_carpet_area",{entity_id:t,...Ci(this.carpets)})),i?this.close():this.host.requestUpdate()}ask(t){this.confirming=t,this.host.requestUpdate()}twoStep(t,e,i){let n=this.host.t.bind(this.host);return this.confirming===t?l`<div class="confirm">
        <button class="text-button" @click=${()=>this.ask("")}>${n("common.cancel")}</button>
        <button class="text-button strong" @click=${async()=>{this.confirming=void 0,await i(),this.host.requestUpdate()}}>${n("common.confirm")}</button>
      </div>`:l`<button class="text-button" ?disabled=${this.locked} @click=${()=>this.ask(t)}>${e}</button>`}mapPanel(){let t=this.host.t.bind(this.host),e=(d,p={})=>this.host.call(y,d,{entity_id:this.host.vacuumId,...p}),i=this.host.vacuum?.attributes??{},n=i.selected_map_id,s=(Array.isArray(i.maps)?i.maps:[]).find(d=>d.id===n),c=Array.isArray(s?.recovery_map)?s.recovery_map:[],a=this.mapName??String(s?.custom_name||s?.name||"");return l`<div class="edit-panel">
      ${i.has_temporary_map?l`<div class="edit-row">
            <span>${t("edit.new_map")}</span>
            ${this.twoStep("save-temp",t("edit.save_map"),()=>e("vacuum_save_temporary_map"))}
            ${this.twoStep("discard-temp",t("edit.discard_map"),()=>e("vacuum_discard_temporary_map"))}
            ${n!==void 0?this.twoStep("replace-temp",t("edit.replace_map"),()=>e("vacuum_replace_temporary_map",{map_id:n})):m}
          </div>`:m}
      ${n!==void 0?l`<div class="edit-row">
              <input class="edit-input" aria-label=${t("edit.rename")} .value=${a} @input=${d=>this.mapName=d.target.value} />
              <button class="text-button" ?disabled=${this.locked||!a.trim()} @click=${async()=>{await e("vacuum_rename_map",{map_id:n,map_name:a.trim()})&&(this.mapName=void 0),this.host.requestUpdate()}}>${t("edit.rename")}</button>
            </div>
            <div class="edit-row">
              <span>${t("edit.backup_hint")}</span>
              <button class="text-button" ?disabled=${this.locked} @click=${()=>e("vacuum_backup_map",{map_id:n})}>${t("edit.backup")}</button>
            </div>
            <div class="group-title">${t("edit.restore_points")}</div>
            ${c.length?c.map((d,p)=>l`<div class="edit-row"><span>${d}</span>${this.twoStep(`restore-${p}`,t("edit.restore"),()=>e("vacuum_restore_map",{map_id:n,recovery_map_index:p+1}))}</div>`):l`<div class="edit-row"><span class="muted">${t("edit.no_backups")}</span></div>`}
            <div class="edit-row">${this.twoStep("delete-map",t("edit.delete_map"),()=>e("vacuum_delete_map",{map_id:n}))}</div>`:m}
    </div>`}bar(){let t=this.host.t.bind(this.host),e=this.tool,i=this.groupOf(e),n=this.confirming==="apply",r=e==="merge"?"edit.merge_rooms":e==="split"?"edit.split_room":e==="carpet"?"edit.save_carpets":"edit.save_zones";return l`<div class="segmented" role="radiogroup">
        ${Pi.map(s=>l`<button class="option" role="radio" aria-checked=${s===i?"true":"false"} ?disabled=${this.dirty&&s!==i} @click=${()=>s!==i&&this.open(s.tools[0])}>
          <ha-icon icon=${s.icon}></ha-icon><span>${t(`edit.group_${s.name}`)}</span>
        </button>`)}
      </div>
      ${i.tools.length>1?l`<div class="segmented" role="radiogroup">
            ${i.tools.map(s=>l`<button class="option" role="radio" aria-checked=${e===s?"true":"false"} @click=${()=>this.open(s)}>
              <ha-icon icon=${Oi[s]}></ha-icon><span>${t(`edit.${s}`)}</span>
            </button>`)}
          </div>`:m}
      ${e==="map"?this.mapPanel():m}
      <div class="actions">
        ${e==="map"?m:l`<button class="button primary" ?disabled=${!this.ready} @click=${()=>n?this.apply():this.ask("apply")}>
              <ha-icon icon=${n?"mdi:check":Oi[e]}></ha-icon>
              <span>${t(n?"edit.confirm":r)}</span>
            </button>`}
        ${this.pickedWall!==void 0?l`<button class="button icon" aria-label=${t("edit.delete_wall")} title=${t("edit.delete_wall")} @click=${()=>this.deleteWall()}>
              <ha-icon icon="mdi:delete-outline"></ha-icon>
            </button>`:m}
        <button class="button icon" aria-label=${t("edit.done")} title=${t("edit.done")} @click=${()=>this.close()}>
          <ha-icon icon="mdi:close"></ha-icon>
        </button>
      </div>`}};var Fo=/\b(?:\d{1,3}\.){3}\d{1,3}\b/g,Ko=/\b(?:[0-9a-f]{2}[:-]){5}[0-9a-f]{2}\b/gi,Zo=/[\w.+-]+@[\w-]+\.[\w.-]+/g,Bo=/([?&](?:token|access_token|authSig)=)[^&"\s]+/g,Wo=/^(serial(_number)?|sn|mac(_address)?|token|access_token|did|uid|ip(_address)?|ssid|bssid|password|api_key|host|username|email|cloud_.*|account.*)$/i;function ke(o){return typeof o=="string"?o.replace(Bo,"$1REDACTED").replace(Zo,"x@x").replace(Fo,"x.x.x.x").replace(Ko,"xx:xx:xx:xx:xx:xx"):Array.isArray(o)?o.map(ke):o&&typeof o=="object"?Object.fromEntries(Object.entries(o).map(([t,e])=>[t,Wo.test(t)?"REDACTED":ke(e)])):o}function Hi(o,t,e,i,n,r){let s=e.deviceId?o.devices?.[e.deviceId]:void 0,c=[...e.vacuum&&!e.all.includes(e.vacuum)?[e.vacuum]:[],...e.all].map(d=>{let p=o.states[d],u=o.entities?.[d];return{entity_id:d,translation_key:u?.translation_key??null,entity_category:u?.entity_category??null,hidden:u?.hidden??!1,state:p?.state??null,attributes:p?ke(p.attributes):null}}),a=n.model;return{generated_at:new Date().toISOString(),card:{version:i,config:ke(t)},home_assistant:{version:o.config?.version,language:o.language,locale:o.locale,dark_mode:o.themes?.darkMode??null},client:{user_agent:navigator.userAgent,viewport:[window.innerWidth,window.innerHeight],device_pixel_ratio:window.devicePixelRatio,card_width:Math.round(r),popover_api:A},robot:{device_id:e.deviceId??null,manufacturer:s?.manufacturer??null,model:s?.model??null,vacuum:e.vacuum??null,integration:y,integration_version:pi(o)??null,services:Object.keys(o.services?.[y]??{}).sort(),entities_found:e.all.length,global_keys:[...e.global.keys()].sort(),rooms_with_entities:[...e.rooms.keys()].sort((d,p)=>d-p)},rooms:ne(o,e),map:{map_data_entity:n.mapData??null,map_data_state:n.mapData?o.states[n.mapData]?.state??null:null,map_camera_entity:n.mapCamera??null,loaded:n.loaded,loading:n.loading,error:n.error??null,uses_image_fallback:n.usesImage,model:a?{kind:a.kind,rotation:a.rotation,bounds:a.bounds,rooms:a.kind==="vector"?a.segments.map(d=>d.id):a.rooms.map(d=>d.id),robot:a.kind==="vector"?!!a.robot:null,charger:a.kind==="vector"?!!a.charger:null,paths:a.kind==="vector"?a.paths.length:null}:null},entities:c}}function Ii(o,t){let e=document.createElement("a");e.href=URL.createObjectURL(new Blob([JSON.stringify(o,null,2)],{type:"application/json"})),e.download=t,document.body.appendChild(e),e.click(),window.setTimeout(()=>{URL.revokeObjectURL(e.href),e.remove()},2e3)}function ze(o){let t=o.currentTarget;if(Math.abs(o.deltaY)<=Math.abs(o.deltaX)||t.scrollWidth<=t.clientWidth)return;let e=t.scrollWidth-t.clientWidth,i=Math.max(0,Math.min(e,t.scrollLeft+o.deltaY));i!==t.scrollLeft&&(o.preventDefault(),t.scrollLeft=i)}function Se(o){if(!(o instanceof HTMLElement))return;let t=o.scrollWidth-o.clientWidth;o.toggleAttribute("data-more-start",o.scrollLeft>1),o.toggleAttribute("data-more-end",o.scrollLeft<t-1)}var Ee=o=>Se(o.currentTarget),We=new WeakMap;function Ae(o){if(o.pointerType!=="mouse"||o.button!==0)return;let t=o.currentTarget;t.scrollWidth<=t.clientWidth||We.set(t,{pointerId:o.pointerId,startX:o.clientX,startLeft:t.scrollLeft,moved:!1})}function Me(o){let t=o.currentTarget,e=We.get(t);if(!e||e.pointerId!==o.pointerId)return;let i=o.clientX-e.startX;if(!e.moved){if(Math.abs(i)<5)return;e.moved=!0,t.setPointerCapture(o.pointerId),t.setAttribute("data-dragging","")}o.preventDefault(),t.scrollLeft=e.startLeft-i}function L(o){let t=o.currentTarget,e=We.get(t);if(!e||e.pointerId!==o.pointerId||(We.delete(t),t.removeAttribute("data-dragging"),!e.moved))return;let i=n=>{n.stopPropagation(),n.preventDefault()};t.addEventListener("click",i,{capture:!0,once:!0}),window.setTimeout(()=>t.removeEventListener("click",i,{capture:!0}),0)}var G=[{key:"main_brush",reset:"button.reset_main_brush"},{key:"side_brush",reset:"button.reset_side_brush"},{key:"filter",reset:"button.reset_filter"},{key:"mop_pad",reset:"button.reset_mop_pad"},{key:"sensor_dirty",reset:"button.reset_sensor"},{key:"wheel_dirty",reset:"button.reset_wheel"},{key:"water_outlet_filter_dirty",reset:"button.reset_water_outlet_filter"},{key:"onboard_dirty_water_tank",reset:"button.reset_onboard_dirty_water_tank"}];function Pt(o,t){return{name:o.t(`consumable.${t.key}`),left:o.st(o.eid(`sensor.${t.key}_left`))}}function Ye(o,t){let e=G.find(n=>n.reset===`button.reset_${t}`);if(e)return Pt(o,e);let i=o.eid(`sensor.${t}_left`)??o.eid(`sensor.${t}_dirty_left`);return i?{name:o.label(i),left:o.st(i)}:{name:te(t)}}function Xe(o){let t=new Set;return o.filter(e=>{let i=e.left?.entity_id??e.name;return t.has(i)?!1:(t.add(i),!0)})}function Ge(o,t){return _(t.left)?`${t.name} ${o.fmt(t.left)}`:t.name}var Ht=[{name:"cleaning",icon:"mdi:tune-variant"},{name:"rooms",icon:"mdi:floor-plan"},{name:"station",icon:"mdi:home-lightning-bolt-outline"},{name:"maintenance",icon:"mdi:wrench-outline"},{name:"settings",icon:"mdi:cog-outline"},{name:"history",icon:"mdi:history"}],It=["select.cleangenius","select.cleaning_mode","select.cleangenius_mode","select.suction_level","number.wetness_level","select.mop_pad_humidity","select.mop_pressure","select.cleaning_route"],Li=[["group.mode",["select.cleangenius","select.cleangenius_mode","select.cleaning_mode","switch.customized_cleaning"]],["group.suction",["select.suction_level","switch.max_suction_power","switch.large_particles_boost"]],["group.mopping",["number.wetness_level","select.mop_pad_humidity","select.mop_pressure","switch.mopping_with_detergent","switch.mop_extend","select.mop_extend_frequency","switch.side_reach","switch.floor_direction_cleaning"]],["group.route",["select.cleaning_route","select.auto_recleaning","select.low_lying_area_frequency","switch.dynamic_obstacle_cleaning"]],["group.carpets",["select.carpet_cleaning","switch.carpet_boost","switch.intensive_carpet_cleaning","switch.clean_carpets_first","switch.lift_chassis_on_carpet","switch.side_brush_carpet_rotate"]]],Vi=["sensor.self_wash_base_status","sensor.auto_empty_status","sensor.drainage_status","sensor.station_drainage_status","sensor.dust_bag_drying_status","sensor.dust_bag_drying_left","sensor.clean_water_tank_status","sensor.dirty_water_tank_status","sensor.dust_bag_status","sensor.detergent_status","sensor.hot_water_status","sensor.mop_pad","sensor.dust_collection","sensor.low_water_warning"],de=["button.self_clean","button.manual_drying","button.start_auto_empty","button.manual_dust_bag_drying","button.base_station_cleaning","button.empty_water_tank","button.water_tank_draining","button.base_station_self_repair"],Ui=[["group.mop_washing",["switch.self_clean","select.self_clean_frequency","number.self_clean_area","number.self_clean_time","select.washing_mode","select.water_temperature","switch.smart_mop_washing","switch.mop_washing_with_detergent","select.auto_rewashing"]],["group.drying",["switch.auto_drying","select.drying_time","switch.silent_drying"]],["group.emptying",["select.auto_empty_mode","switch.dust_bag_drying","switch.auto_water_refilling"]]],qi=[["group.obstacles",["switch.obstacle_avoidance","switch.ai_obstacle_detection","switch.ai_furniture_detection","switch.ai_pet_detection","switch.ai_fluid_detection","switch.fuzzy_obstacle_detection","switch.collision_avoidance","switch.stain_avoidance","select.stain_recognition","switch.active_light_enhanced_detection","switch.pet_focused_detection","switch.intelligent_recognition","switch.ai_obstacle_picture","switch.ai_obstacle_image_upload","switch.pet_picture","switch.obstacle_crossing","select.obstacle_crossing","switch.clearance_leg_obstacle_crossing","switch.active_suspension_crossing","select.auto_lds_coverage","switch.fill_light","switch.camera_light_brightness_auto","number.camera_light_brightness"]],["group.charging",["select.battery_charge_level","switch.power_saving","switch.resume_cleaning","switch.off_peak_charging","time.off_peak_charging_start","time.off_peak_charging_end"]],["group.dnd",["switch.dnd","time.dnd_start","time.dnd_end","switch.dnd_disable_auto_empty","switch.dnd_disable_resume_cleaning","switch.dnd_reduce_volume"]],["group.voice",["number.volume","switch.voice_assistant","switch.disable_voice_wake_up","select.voice_assistant_language","switch.streaming_voice_prompt","select.streaming_voice_prompt","switch.minimal_voice_prompts","switch.ring_light_always_on"]],["group.map",["select.selected_map","select.map_rotation","switch.multi_floor_map","button.start_fast_mapping","button.start_mapping","button.backup_saved_map","button.reload_shortcuts"]],["group.system",["switch.child_lock","switch.human_follow","switch.lds_state","button.clear_warning"]]],ji=["sensor.total_cleaned_area","sensor.total_cleaning_time","sensor.cleaning_count","sensor.first_cleaning_date","sensor.cleaning_history","sensor.cruising_history"],Ni=["select.order","select.name","select.visibility","select.floor_material","select.floor_material_direction"],Yo=["select.cleaning_mode","select.suction_level","number.wetness_level","select.mop_pad_humidity","select.mop_pressure","select.cleaning_times","select.cleaning_route"],Xo=["sensor.status","sensor.state","sensor.task_status","sensor.battery_level","sensor.charging_status","binary_sensor.charging_state","sensor.error","binary_sensor.problem","binary_sensor.maintenance","sensor.cleaned_area","sensor.cleaning_time","sensor.cleaning_progress","sensor.current_room","sensor.drying_progress","sensor.drying_left"];function Go(){let o=new Set([...It,...Vi,...de,...ji]);for(let[,t]of[...Li,...Ui,...qi])t.forEach(e=>o.add(e));for(let t of G)o.add(t.reset),o.add(`sensor.${t.key}_left`),o.add(`sensor.${t.key}_time_left`);return o}var Jo=Go();function Re(o,t,e){return Ai(o,e)?l`<section class="group">
    <h3 class="group-title">${o.t(t)}</h3>
    <div class="group-rows">${Ei(o,e)}</div>
  </section>`:m}function Qo(o){let t=Math.max(0,Math.min(100,o)),e=t<=10?"error":t<=25?"warning":"";return l`<div class="bar ${e}" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow=${t}>
    <div class="bar-fill" style="width:${t}%"></div>
  </div>`}function Fi(o){let t=Object.values(o.vacuum?.attributes.shortcuts??{});return l`
    ${t.length?l`<section class="group">
          <h3 class="group-title">${o.t("group.shortcuts")}</h3>
          <div class="chips">
            ${t.map(e=>l`<button class="chip ${e.running?"active":""}" @click=${()=>o.startShortcut(e.id)}>
              <ha-icon icon="mdi:play-circle-outline"></ha-icon><span>${e.name}</span>
            </button>`)}
          </div>
        </section>`:m}
    ${Li.map(([e,i])=>Re(o,e,i))}
  `}function Ki(o){let t=o.value(o.eid("switch.customized_cleaning")??"")==="on",e=n=>Number(o.value(o.roomEntity(n.id,"select.order")??"")??NaN),i=[...o.rooms].sort((n,r)=>(e(n)||99)-(e(r)||99)||n.id-r.id);return i.length?l`
    <div class="group-rows">${X(o,o.eid("switch.customized_cleaning"))}</div>
    ${t?m:l`<p class="note">${o.t("rooms.customize_off")}</p>`}
    <div class="room-list">
      ${i.map(n=>{let r=t?[...Ni,...Yo]:Ni,s=`room-${n.id}`,c=o.expanded.has(s),a=e(n);return l`<div class="room-card ${c?"open":""}">
          <div class="room-head" role="button" tabindex="0" aria-expanded=${c?"true":"false"}
            @click=${()=>o.toggleExpanded(s)} @keydown=${Y(()=>o.toggleExpanded(s))}>
            <span class="room-dot" style="--room-color:${ae(n.id)}"><ha-icon icon=${n.icon||"mdi:home-outline"}></ha-icon></span>
            <span class="room-name">${n.name}${n.hidden?l` <span class="muted">(${o.t("rooms.hidden")})</span>`:m}</span>
            ${Number.isFinite(a)?l`<span class="order-badge" title=${o.t("rooms.order")}>${a}</span>`:m}
            <ha-icon class="chevron" icon="mdi:chevron-down"></ha-icon>
          </div>
          ${c?l`<div class="group-rows">${r.map(d=>X(o,o.roomEntity(n.id,d),{roomName:n.name}))}</div>`:m}
        </div>`})}
    </div>
  `:l`<p class="empty">${o.t("rooms.none")}</p>`}function Zi(o){let t=o.st(o.eid("sensor.drying_progress")),e=o.st(o.eid("sensor.drying_left")),i=de.map(n=>o.eid(n)).filter(n=>!!n&&o.st(n)?.state!=="unavailable");return l`
    ${_(t)&&Number(t.state)>0?l`<section class="group">
          <h3 class="group-title">${o.t("status.drying")}</h3>
          <div class="progress-row">
            ${Qo(Number(t.state))}
            <span class="muted">${o.fmt(t)}${_(e)?l` · ${o.fmt(e)}`:m}</span>
          </div>
        </section>`:m}
    ${i.length?l`<section class="group">
          <h3 class="group-title">${o.t("group.station_actions")}</h3>
          <div class="action-grid">
            ${i.map(n=>{let r=o.st(n);return l`<button class="action-tile" @click=${()=>o.press(n)}>
                <ha-state-icon .hass=${o.hass} .stateObj=${r}></ha-state-icon>
                <span>${o.label(n)}</span>
              </button>`})}
          </div>
        </section>`:m}
    ${Re(o,"group.station_status",Vi)}
    ${Ui.map(([n,r])=>Re(o,n,r))}
  `}var Ot=o=>o<=10?"error":o<=25?"warning":"ok";function Di(o,t,e,i,n,r){let s=(t-e)/2,c=2*Math.PI*s,a=Math.max(0,Math.min(100,o));return l`<div class="ring ${i}" style="width:${t}px;height:${t}px" role="img" aria-label=${r}>
    <svg viewBox="0 0 ${t} ${t}" aria-hidden="true">
      <circle class="ring-track" cx=${t/2} cy=${t/2} r=${s} stroke-width=${e}></circle>
      <circle class="ring-value" cx=${t/2} cy=${t/2} r=${s} stroke-width=${e}
        stroke-dasharray="${c*a/100} ${c}" transform="rotate(-90 ${t/2} ${t/2})"></circle>
    </svg>
    <div class="ring-inner">${n}</div>
  </div>`}function en(o,t){if(!_(t))return"";let e=Number(t.state),i=t.attributes.unit_of_measurement,n=i==="d"?e*24:i==="min"?e/60:i==="h"?e:NaN;if(!Number.isFinite(n))return o.t("consumable.left",{h:o.fmt(t)});let r=n<48?o.t("maint.hours",{n:Math.round(n)}):o.t("maint.days",{n:Math.round(n/24)});return o.t("consumable.left",{h:r})}function Bi(o){let t=G.map(a=>{let d=o.st(o.eid(`sensor.${a.key}_left`));return{...a,left:d,time:o.st(o.eid(`sensor.${a.key}_time_left`)),resetId:o.eid(a.reset),pct:Number(d?.state)}}).filter(a=>_(a.left)&&Number.isFinite(a.pct)).sort((a,d)=>a.pct-d.pct),e=new Set(t.map(a=>a.left.entity_id)),i=Xe((o.st(o.eid("binary_sensor.maintenance"))?.attributes.items??[]).map(a=>Ye(o,a))).filter(a=>!a.left||!e.has(a.left.entity_id)),n=a=>o.t(`consumable.${a}`),r=a=>en(o,a.time),s=t.filter(a=>a.pct<=25),c=t[0];return l`
    ${i.length?l`<div class="alert info"><ha-icon icon="mdi:wrench-clock"></ha-icon><div class="alert-text">${i.map(a=>l`<div>${Ge(o,a)}</div>`)}</div></div>`:m}
    ${c?l`<div class="mt-summary ${Ot(c.pct)}">
          ${Di(c.pct,72,7,Ot(c.pct),l`<span class="mt-summary-pct">${Math.round(c.pct)}<small>%</small></span>`,`${n(c.key)} ${o.fmt(c.left)}`)}
          <div class="mt-summary-text">
            <span class="mt-summary-title">${s.length===0?o.t("maint.all_good"):s.length===1?o.t("maint.replace_one",{name:n(c.key)}):o.t("maint.due_many",{n:s.length})}</span>
            <span class="muted">${[s.length===1?"":o.t("maint.next",{name:n(c.key)}),o.fmt(c.left),r(c)].filter(Boolean).join(" \xB7 ")}</span>
          </div>
        </div>`:m}
    <section class="group">
      <h3 class="group-title">${o.t("group.consumables")}</h3>
      <div class="mt-grid">
        ${t.map(a=>{let d=n(a.key),p=Ot(a.pct),u=()=>o.moreInfo(a.left.entity_id);return l`<div class="mt-tile ${p}">
            <div class="mt-tile-head" role="button" tabindex="0" aria-label=${`${d}: ${o.t("common.more_info")}`} @click=${u} @keydown=${Y(u)}>
              ${Di(a.pct,48,4,p,l`<ha-state-icon .hass=${o.hass} .stateObj=${a.left}></ha-state-icon>`,o.fmt(a.left))}
              <div class="mt-tile-text">
                <span class="mt-name">${d}</span>
                <span class="mt-meta">
                  <span class="mt-pct">${o.fmt(a.left)}</span>
                  ${r(a)?l`<span class="mt-time muted">${r(a)}</span>`:m}
                </span>
              </div>
            </div>
            ${a.resetId?o.confirming===a.resetId?l`<div class="mt-confirm">
                    <span>${o.t("consumable.confirm",{name:wt(o.hass,d)})}</span>
                    <div class="confirm">
                      <button class="text-button" @click=${()=>o.confirm(void 0)}>${o.t("common.cancel")}</button>
                      <button class="text-button strong" @click=${()=>{o.confirm(void 0),o.press(a.resetId)}}>${o.t("consumable.reset")}</button>
                    </div>
                  </div>`:l`<button class="text-button mt-reset" aria-label=${o.t("consumable.reset_name",{name:wt(o.hass,d)})} @click=${()=>o.confirm(a.resetId)}>
                    <ha-icon icon="mdi:restore"></ha-icon><span class="mt-reset-label">${o.t("consumable.reset")}</span>
                  </button>`:m}
          </div>`})}
      </div>
    </section>
  `}function Wi(o){let t=[],e=[];for(let[n,r]of o.res.global){if(Jo.has(n))continue;let s=n.split(".")[0];s!=="camera"&&(s==="sensor"||s==="binary_sensor"?Xo.includes(n)||e.push(r):t.push(r))}let i=o.vacuum?.attributes.schedule??[];return l`
    ${qi.map(([n,r])=>Re(o,n,r))}
    ${i.length?l`<section class="group">
          <h3 class="group-title">${o.t("group.schedule")} <span class="muted">· ${o.t("common.read_only")}</span></h3>
          <div class="group-rows">
            ${i.map(n=>l`<div class="row">
              <div class="row-head"><ha-icon class="row-icon" icon=${n.enabled?"mdi:calendar-clock":"mdi:calendar-remove-outline"}></ha-icon><span class="row-name">${n.time}</span></div>
              <span class="row-value">${on(o,n.repeats)}</span>
            </div>`)}
          </div>
        </section>`:m}
    ${t.some(n=>X(o,n)!==m)?l`<section class="group"><h3 class="group-title">${o.t("group.other")}</h3><div class="group-rows">${t.map(n=>X(o,n))}</div></section>`:m}
    ${e.length?l`<section class="group"><h3 class="group-title">${o.t("group.diagnostics")}</h3><div class="group-rows">${e.map(n=>X(o,n))}</div></section>`:m}
    ${tn(o)}
  `}function tn(o){return l`<section class="group">
    <h3 class="group-title">${o.t("group.about")}</h3>
    <div class="group-rows">
      <div class="row">
        <div class="row-head"><ha-icon class="row-icon" icon="mdi:information-outline"></ha-icon><span class="row-name">${o.t("about.version")}</span></div>
        <span class="row-value">${o.version}</span>
      </div>
      <div class="row">
        <div class="row-head"><ha-icon class="row-icon" icon="mdi:bug-outline"></ha-icon><span class="row-name">${o.t("about.debug")}</span></div>
        <div class="confirm">
          ${o.canCopy?l`<button class="text-button" @click=${()=>o.copyDebug()}><ha-icon icon="mdi:content-copy"></ha-icon>${o.t("about.copy")}</button>`:m}
          <button class="text-button strong" @click=${()=>o.downloadDebug()}><ha-icon icon="mdi:download"></ha-icon>${o.t("about.download")}</button>
        </div>
      </div>
      <div class="row">
        <div class="row-head"><ha-icon class="row-icon" icon="mdi:github"></ha-icon><span class="row-name">${o.t("about.report")}</span></div>
        <a class="text-button" href=${o.issueUrl} target="_blank" rel="noopener noreferrer" aria-label=${o.t("about.report")}><ha-icon icon="mdi:open-in-new"></ha-icon></a>
      </div>
    </div>
    <p class="note">${o.t("about.debug_note")}</p>
  </section>`}function on(o,t){if(!/^[01]{7}$/.test(t??""))return String(t??"");let e=new Intl.DateTimeFormat(o.hass.locale?.language||"en",{weekday:"short"});return[...t].map((i,n)=>i==="1"?e.format(new Date(2023,0,1+n)):"").filter(Boolean).join(", ")}function Yi(o){let t=o.st(o.eid("sensor.cleaning_history")),e=t?Object.entries(t.attributes).filter(([,c])=>c&&typeof c=="object"&&"timestamp"in c).map(([c,a])=>({key:c,...a})):[],i=Object.values(o.mapCamera?.attributes.cleaning_history_picture??{}),n=Object.entries(o.mapCamera?.attributes.obstacles??{}),r=Object.entries(o.mapCamera?.attributes.obstacle_picture??{}),s=c=>r.find(([a])=>a.split(":")[0]===c)?.[1];return l`
    ${Re(o,"group.totals",ji.slice(0,4))}
    <section class="group">
      <h3 class="group-title">${o.t("group.runs")}</h3>
      ${e.length?l`<div class="runs">
            ${e.map((c,a)=>{let d=`run-${c.key}`,p=o.expanded.has(d),u=i[a];return l`<div class="run">
                <div class="run-head">
                  <ha-icon class="run-icon ${c.completed?"ok":"ko"}" icon=${c.completed?"mdi:check-circle-outline":"mdi:alert-circle-outline"}
                    title=${o.t(c.completed?"history.completed":"history.interrupted")}></ha-icon>
                  <div class="run-text">
                    <span class="run-date">${o.formatDate(Number(c.timestamp))}</span>
                    <span class="muted">${[c.cleaned_area,c.cleaning_time,c.status].filter(Boolean).join(" \xB7 ")}</span>
                  </div>
                  ${u?l`<button class="text-button" aria-expanded=${p?"true":"false"} @click=${()=>o.toggleExpanded(d)}>
                        <ha-icon icon=${p?"mdi:map-minus":"mdi:map-search-outline"}></ha-icon>
                        <span class="sr-only">${o.t(p?"history.hide_map":"history.show_map")}</span>
                      </button>`:m}
                </div>
                ${p&&u?l`<img class="run-map" src=${u} alt="" loading="lazy" />`:m}
              </div>`})}
          </div>`:l`<p class="empty">${o.t("history.empty")}</p>`}
    </section>
    ${n.length?l`<section class="group">
          <h3 class="group-title">${o.t("group.obstacle_photos")}</h3>
          <div class="obstacles">
            ${n.map(([c,a])=>{let d=s(c);return l`<figure class="obstacle">
                ${d?l`<img src=${d} alt=${a.type??""} loading="lazy" />`:l`<div class="obstacle-ph"><ha-icon icon="mdi:image-off-outline"></ha-icon></div>`}
                <figcaption><strong>${a.type??""}</strong><span class="muted">${[a.room,a.possibility?`${a.possibility}%`:""].filter(Boolean).join(" \xB7 ")}</span></figcaption>
              </figure>`})}
          </div>
        </section>`:m}
  `}function Xi(o){let t={ArrowUp:"forward",ArrowDown:"back",ArrowLeft:"left",ArrowRight:"right"},e=r=>s=>{s.preventDefault(),s.currentTarget.setPointerCapture?.(s.pointerId),o.remoteStart(r)},i=()=>o.remoteStop(),n=(r,s,c)=>l`<button
    class="dpad-btn ${r} ${o.remoteDir===r?"active":""}"
    ?disabled=${!o.remoteOn}
    aria-label=${o.t(c)}
    title=${o.t(c)}
    @pointerdown=${e(r)}
    @pointerup=${i}
    @pointercancel=${i}
    @lostpointercapture=${i}
    @keydown=${a=>(a.key===" "||a.key==="Enter")&&!a.repeat&&(a.preventDefault(),o.remoteStart(r))}
    @keyup=${a=>(a.key===" "||a.key==="Enter")&&o.remoteStop()}
    @contextmenu=${a=>a.preventDefault()}
  ><ha-icon icon=${s}></ha-icon></button>`;return l`
    <button class="button primary remote-toggle" @click=${()=>o.setRemoteOn(!o.remoteOn)}>
      <ha-icon icon=${o.remoteOn?"mdi:stop-circle-outline":"mdi:play-circle-outline"}></ha-icon>
      <span>${o.t(o.remoteOn?"remote.end":"remote.begin")}</span>
    </button>
    ${o.liveView?l`<div class="live-view">${o.liveView}</div>`:m}
    ${o.liveView&&o.audioReady?l`<div class="remote-row">
          <button class="chip" aria-pressed=${o.listening?"true":"false"} @click=${()=>o.setListening(!o.listening)}>
            <ha-icon icon=${o.listening?"mdi:volume-high":"mdi:volume-off"}></ha-icon><span>${o.t("remote.sound")}</span>
          </button>
          <button class="chip" aria-pressed=${o.talking?"true":"false"} @click=${()=>o.toggleTalk()}>
            <ha-icon icon=${o.talking?"mdi:send":"mdi:microphone"}></ha-icon><span>${o.t("remote.talk")}</span>
          </button>
        </div>`:m}
    <p class="note">${o.t("remote.hint")}</p>
    <div
      class="dpad"
      role="group"
      tabindex="0"
      aria-label=${o.t("sheet.remote")}
      @keydown=${r=>t[r.key]&&(r.preventDefault(),!r.repeat&&o.remoteStart(t[r.key]))}
      @keyup=${r=>t[r.key]&&o.remoteStop()}
    >
      ${n("forward","mdi:arrow-up-bold","remote.forward")}
      ${n("left","mdi:rotate-left","remote.left")}
      <button class="dpad-stop" ?disabled=${!o.remoteOn} aria-label=${o.t("remote.stop")} title=${o.t("remote.stop")} @click=${i}><ha-icon icon="mdi:stop"></ha-icon></button>
      ${n("right","mdi:rotate-right","remote.right")}
      ${n("back","mdi:arrow-down-bold","remote.back")}
    </div>
    <div class="remote-row">
      <button class="chip" aria-pressed=${o.remoteFast?"true":"false"} @click=${()=>o.setRemoteFast(!o.remoteFast)}>
        <ha-icon icon=${o.remoteFast?"mdi:speedometer":"mdi:speedometer-slow"}></ha-icon><span>${o.t("remote.fast")}</span>
      </button>
      <button class="chip" @click=${()=>o.dock()}><ha-icon icon="mdi:home-import-outline"></ha-icon><span>${o.t("action.dock")}</span></button>
    </div>
  `}var T=["all","rooms","zone","spot","goto"];var Je="0.1.8-local.2",Qe="dreame-card",Nt="dreame-card-editor",nn="https://github.com/fabioscarparo/dreame-vacuum-card/issues/new?template=bug_report.yml",rn=new Set(["primary","accent","red","pink","purple","deep-purple","indigo","blue","light-blue","cyan","teal","green","light-green","lime","yellow","amber","orange","deep-orange","brown","light-grey","grey","dark-grey","blue-grey","black","white","disabled"]),sn=o=>rn.has(o)?`var(--${o}-color)`:o,an={all:"mdi:home-outline",rooms:"mdi:floor-plan",zone:"mdi:selection-drag",spot:"mdi:target",goto:"mdi:map-marker-outline"},Gi=new Set(["no_error","none","0",""]),cn=new Set(["idle","completed","complete","off","standby","no_task","not_performed","drying_complete"]),Ji=new Set(["installed","enabled","normal","ok","sufficient","available","idle"]),Qi=["sensor.clean_water_tank_status","sensor.dirty_water_tank_status","sensor.dust_bag_status","sensor.detergent_status"],eo=5e3,ln=400,dn={forward:o=>({rotation:0,velocity:o?300:150}),back:o=>({rotation:0,velocity:o?-200:-100}),left:o=>({rotation:o?90:45,velocity:0}),right:o=>({rotation:o?-90:-45,velocity:0})},Te=[],to=48,pn=700;function mn(o,t){if(!Number.isFinite(o))return"mdi:battery-unknown";let e=Math.round(o/10)*10;return t?e>=100?"mdi:battery-charging-100":e<=0?"mdi:battery-charging-outline":`mdi:battery-charging-${e}`:e>=100?"mdi:battery":e<=0?"mdi:battery-outline":`mdi:battery-${e}`}var Ce=class extends z{constructor(){super(...arguments);this.res={deviceName:"",global:new Map,rooms:new Map,all:[]};this.expanded=new Set;this._mode="all";this._selected=[];this._zones=[];this._repeats=1;this._pending=new Map;this._drafts=new Map;this._loader=new Fe(()=>this.requestUpdate());this._options=new W(this,"select-menu");this.remoteFast=!1;this.remoteOn=!1;this._editor=new Be(this);this.listening=!1;this.talking=!1;this._obstaclePop=new W(this,"obstacle-pop",240);this._onVisibility=()=>{document.visibilityState==="visible"&&this._syncMap()}}static getConfigElement(){return document.createElement(Nt)}static getStubConfig(e){let i=di(e);return i?{device_id:i}:{}}setConfig(e){if(!e)throw new Error("Invalid configuration");if(e.modes&&(!Array.isArray(e.modes)||e.modes.some(i=>!T.includes(i))))throw new Error(`modes must be a list of: ${T.join(", ")}`);this._config={...e},this._mode=e.default_mode&&T.includes(e.default_mode)?e.default_mode:e.modes?.[0]??"all",e.color?this.style.setProperty("--card-accent",sn(e.color)):this.style.removeProperty("--card-accent"),this._hass&&(this.res=ie(this._hass,this._config),this._syncMap()),this.requestUpdate()}set hass(e){let i=this._hass;this._hass=e,this._config&&((!i||i.entities!==e.entities||i.devices!==e.devices)&&(this.res=ie(e,this._config)),this.liveView&&(this.liveView.hass=e),this._followFloor(),this._dropSettledPending(),this._syncMap(),(!i||this._changed(i,e))&&this.requestUpdate())}_followFloor(){let e=qe(this.vacuum);e!==void 0&&(this._floor!==void 0&&e!==this._floor&&(this._clearSelection(),this._editor.close()),this._floor=e)}_syncMap(){let e=this._hass;if(!e||!this._config)return;let i=this.st(this.eid("camera.map_data")),n=_(i)&&this._config.map_style!=="image"?i.attributes.entity_picture:void 0,r=this.mapCamera?.attributes.frame_id,s=n?`${n}#${r??i?.last_updated??""}`:void 0,c=this.vacuum,a=Number(this.st(this.eid("sensor.cleaned_area"))?.state),d=!!c&&S.has(c.state)&&Number.isFinite(a)&&a>0;this._loader.update(e,n,s,d),this._usesImage()&&this._loadImage()}connectedCallback(){super.connectedCallback(),document.addEventListener("visibilitychange",this._onVisibility),this._syncMap()}get hass(){return this._hass}_changed(e,i){return e.entities!==i.entities||e.devices!==i.devices||e.locale!==i.locale||e.language!==i.language||e.themes!==i.themes?!0:this.res.all.some(n=>e.states[n]!==i.states[n])||!!this.res.vacuum&&e.states[this.res.vacuum]!==i.states[this.res.vacuum]}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("visibilitychange",this._onVisibility),this.setRemoteOn(!1),this._loader.dispose(),this._imageLoading=void 0;for(let e of this._drafts.values())window.clearTimeout(e.timer)}getCardSize(){return 9}getGridOptions(){return{columns:12,min_columns:6}}t(e,i){return w(this._hass,e,i)}st(e){return e?this._hass?.states[e]:void 0}eid(e){return this.res.global.get(e)}roomEntity(e,i){return this.res.rooms.get(e)?.get(i)}get vacuum(){return this.st(this.res.vacuum)}get mapCamera(){return this.st(this.eid("camera.map"))}value(e){let i=this._drafts.get(e);if(i)return String(i.value);let n=this._pending.get(e);return n&&n.until>Date.now()?n.value:this.st(e)?.state}label(e,i){return oe(this.st(e),this.res.deviceName,i)}fmt(e,i){try{return this._hass?.formatEntityState?.(e,i)??i??e.state}catch{return i??e.state}}setOption(e,i){this._optimistic(e,i),this._call("select","select_option",{entity_id:e,option:i})}setSwitch(e,i){this._optimistic(e,i?"on":"off"),this._call("switch",i?"turn_on":"turn_off",{entity_id:e})}stepNumber(e,i){let n=this._drafts.get(e);n&&window.clearTimeout(n.timer);let r=window.setTimeout(()=>{this._drafts.delete(e),this._optimistic(e,String(i)),this._call("number","set_value",{entity_id:e,value:i})},pn);this._drafts.set(e,{value:i,timer:r}),this.requestUpdate()}press(e){this._call("button","press",{entity_id:e})}setTime(e,i){this._optimistic(e,i),this._call("time","set_value",{entity_id:e,time:i})}moreInfo(e){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}confirm(e){this.confirming=e,this.requestUpdate()}toggleExpanded(e){this.expanded.has(e)?this.expanded.delete(e):this.expanded.add(e),this.requestUpdate()}openMenu(e,i,n){this._options.open(e,i,n)}get menuFor(){return this._options.key}remoteStart(e){if(!this.remoteOn||this.remoteDir===e)return;this._remoteHalt(!1),this.remoteDir=e;let i=()=>this._remoteSend(dn[e](this.remoteFast));i(),this._remoteTimer=window.setInterval(i,ln),this.requestUpdate()}remoteStop(){this._remoteHalt(!0)}async setRemoteOn(e){e||(this._remoteHalt(!0),this._talkEnd(!1),this.listening&&this.setListening(!1)),this.remoteOn=e,this.liveView=void 0,this.requestUpdate();let i=this._config?.live_camera;if(!e||!i)return;let n=await window.loadCardHelpers?.();if(!n||!this.remoteOn||this.liveView)return;let r=n.createCardElement({type:"picture-entity",entity:i,camera_view:"live",show_name:!1,show_state:!1,tap_action:{action:"none"},hold_action:{action:"none"}});r.hass=this._hass,this.liveView=r,this.requestUpdate()}get audioReady(){let e=this._hass?.services?.rest_command;return!!e?.mova_listen&&!!e?.mova_talk}_notify(e){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:e},bubbles:!0,composed:!0}))}async _rest(e,i){try{let n=await this._hass.callService("rest_command",e,i,void 0,!1,!0),r=n?.response?.content;if(typeof r=="string")try{r=JSON.parse(r)}catch{r=null}return{ok:n?.response?.status===200,body:r??{}}}catch{return{ok:!1,body:{}}}}_muteLive(e){let i=this.liveView?[this.liveView]:[];for(;i.length;){let n=i.shift();n instanceof HTMLVideoElement&&(n.muted=e),i.push(...Array.from(n.children),...n.shadowRoot?[n.shadowRoot]:[])}}async setListening(e){this.listening=e,window.clearTimeout(this._listenTimer),this._muteLive(!e||this.talking),this.requestUpdate();let i=await this._rest("mova_listen",{on:e});if(!(!e||!this.listening)){if(i.ok&&i.body?.listening!==!1){this._listenTimer=window.setTimeout(()=>this.setListening(!1),59e4);return}this.listening=!1,this._muteLive(!0),this.requestUpdate(),this._notify(this.t("remote.no_sound"))}}toggleTalk(){if(this.talking)return this._talkEnd(!0);if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)return this._notify(this.t(window.isSecureContext?"remote.not_played":"remote.https"));let e={parts:[]};this._talk=e,this.talking=!0,this._muteLive(!0),this.requestUpdate(),navigator.mediaDevices.getUserMedia({audio:!0}).then(i=>{let n=()=>i.getTracks().forEach(s=>s.stop());if(this._talk!==e)return n();let r=e.rec=new MediaRecorder(i,{audioBitsPerSecond:32e3});r.ondataavailable=s=>s.data?.size&&e.parts.push(s.data),r.onstop=()=>{n(),e.send&&this._sendTalk(new Blob(e.parts,{type:r.mimeType||"audio/mp4"}))},r.start(500),this._notify(this.t("remote.recording")),e.timer=window.setTimeout(()=>this._talkEnd(!0),15e3)}).catch(()=>{this._talk===e&&(this._talkEnd(!1),this._notify(this.t("remote.no_mic")))})}_talkEnd(e){let i=this._talk;if(i){this._talk=void 0,this.talking=!1,window.clearTimeout(i.timer),i.send=e,this._muteLive(!this.listening),this.requestUpdate();try{i.rec&&i.rec.state!=="inactive"&&i.rec.stop()}catch{}}}async _sendTalk(e){if(e.size<200||e.size>18e4)return this._notify(this.t("remote.not_played"));let i=await new Promise(r=>{let s=new FileReader;s.onload=()=>r(String(s.result).split(",")[1]||""),s.onerror=()=>r(""),s.readAsDataURL(e)}),n=i?await this._rest("mova_talk",{audio:i,mime:e.type}):{ok:!1};this._notify(this.t(n.ok?"remote.played":"remote.not_played"))}setRemoteFast(e){this.remoteFast=e,this.requestUpdate()}dock(){this._call("vacuum","return_to_base",{entity_id:this.res.vacuum})}_remoteHalt(e){window.clearInterval(this._remoteTimer),this._remoteTimer=void 0,e&&this.remoteDir&&this._remoteSend({rotation:0,velocity:0}),this.remoteDir&&(this.remoteDir=void 0,this.requestUpdate())}async _remoteSend(e){try{await this._hass?.callService(y,"vacuum_remote_control_move_step",{entity_id:this.res.vacuum,...e})}catch(i){this._remoteHalt(!1),this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this.t("error.service",{msg:i?.message??String(i)})},bubbles:!0,composed:!0}))}}get version(){return Je}get issueUrl(){return nn}get canCopy(){return!!navigator.clipboard?.writeText}_debugInfo(){return Hi(this._hass,this._config,this.res,Je,{mapData:this.eid("camera.map_data"),mapCamera:this.eid("camera.map"),loaded:!!this._loader.map,loading:this._loader.loading,error:this._loader.error,model:this._model(),usesImage:this._usesImage()},this.getBoundingClientRect().width)}downloadDebug(){let e=new Date().toISOString().slice(0,19).replace(/[:T]/g,"-");Ii(this._debugInfo(),`dreame-vacuum-card-debug-${e}.json`)}async copyDebug(){try{await navigator.clipboard.writeText(JSON.stringify(this._debugInfo(),null,2)),this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this.t("about.copied")},bubbles:!0,composed:!0}))}catch(e){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this.t("error.service",{msg:e?.message??String(e)})},bubbles:!0,composed:!0}))}}startShortcut(e){this._call(y,"vacuum_start_shortcut",{entity_id:this.res.vacuum,shortcut_id:e})}formatDate(e){let i=this._hass;if(!i||!Number.isFinite(e))return"";let n=i.locale??{language:i.language},r=n.time_format==="12"?!0:n.time_format==="24"?!1:void 0,s=n.time_zone==="server"?i.config?.time_zone:void 0;try{return new Intl.DateTimeFormat(n.language||i.language,{day:"numeric",month:"short",hour:"numeric",minute:"2-digit",hour12:r,timeZone:s}).format(new Date(e*1e3))}catch{return new Date(e*1e3).toLocaleString()}}async _call(e,i,n){try{return await this._hass?.callService(e,i,n),!0}catch(r){return this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this.t("error.service",{msg:r?.message??String(r)})},bubbles:!0,composed:!0})),!1}}_optimistic(e,i){this._pending.set(e,{value:i,until:Date.now()+eo}),window.setTimeout(()=>{this._dropSettledPending(),this.requestUpdate()},eo+50),this.requestUpdate()}_dropSettledPending(){let e=Date.now();for(let[i,n]of this._pending)(n.until<=e||this.st(i)?.state===n.value)&&this._pending.delete(i)}_modes(){let e=this._config?.modes?.length?this._config.modes:T,i=!!this._model();return e.filter(n=>i||n==="all"||n==="rooms")}get mode(){let e=this._modes();return e.includes(this._mode)?this._mode:e[0]??"all"}_setMode(e){this._mode=e,e!=="spot"&&e!=="goto"&&(this._point=void 0),this.requestUpdate()}_canEditMap(){let e=this._hass?.services?.[y];return this._model()?.kind==="vector"&&!!e?.vacuum_merge_segments&&!!e?.vacuum_set_restricted_zone}get vacuumId(){return this.res.vacuum}call(e,i,n){return this._call(e,i,n)}_toggleRoom(e){if(this.mode!=="rooms"){if(!this._modes().includes("rooms"))return;this._mode="rooms",this._selected=[]}this._selected=this._selected.includes(e)?this._selected.filter(i=>i!==e):[...this._selected,e],this.requestUpdate()}_clearSelection(){this._selected=[],this._zones=[],this._point=void 0,this.requestUpdate()}get rooms(){let e=this._loader.map?.segments.map(i=>({id:i.id,name:i.name??`#${i.id}`}));return ne(this._hass,this.res,e)}_usesImage(){if(this._config?.map_style==="image")return!0;if(this._loader.map)return!1;let e=this.st(this.eid("camera.map_data"));return!_(e)||!!this._loader.error&&!this._loader.loading}_loadImage(){let e=this.mapCamera,i=_(e)?e.attributes.entity_picture:void 0;if(!i||i===this._image?.url||i===this._imageLoading||!Array.isArray(e?.attributes.calibration_points))return;this._imageLoading=i;let n=new Image;n.onload=()=>{this._imageLoading===i&&(this._image={url:i,width:n.naturalWidth,height:n.naturalHeight},this._imageLoading=void 0,this.requestUpdate())},n.onerror=()=>{this._imageLoading===i&&(this._imageLoading=void 0),this.requestUpdate()},n.src=this._hass?.hassUrl?this._hass.hassUrl(i):i}_model(){if(this._loader.map)return this._loader.map;if(!this._usesImage()||!this._image)return;let e=this.mapCamera;if(e)return(this._imageModel?.key!==e||this._imageModel.image!==this._image)&&(this._imageModel={key:e,image:this._image,model:fi(e.attributes,this._image.url,this._image.width,this._image.height)}),this._imageModel.model}_primary(){let e=this.vacuum,i=this.res.vacuum;if(!e||!_(e))return{label:this.t("action.start"),icon:"mdi:play"};let n=e.attributes;if(e.state==="cleaning"||e.state==="returning"&&!n.returning_paused)return{label:this.t("action.pause"),icon:"mdi:pause",run:()=>this._call("vacuum","pause",{entity_id:i})};if(e.state==="paused"||n.returning_paused)return{label:this.t("action.resume"),icon:"mdi:play",run:()=>this._call("vacuum","start",{entity_id:i})};let r=this._repeats;switch(this.mode){case"rooms":{let s=this._selected.length;return{label:s===1?this.t("action.clean_room"):s?this.t("action.clean_rooms",{n:s}):this.t("action.start"),icon:"mdi:play",run:s?()=>this._call(y,"vacuum_clean_segment",{entity_id:i,segments:this._selected,repeats:r}):void 0}}case"zone":{let s=this._zones.length;return{label:s===1?this.t("action.clean_zone"):s?this.t("action.clean_zones",{n:s}):this.t("action.start"),icon:"mdi:play",run:s?()=>this._call(y,"vacuum_clean_zone",{entity_id:i,zone:this._zones,repeats:r}):void 0}}case"spot":return{label:this.t("action.clean_spot"),icon:"mdi:play",run:this._point?()=>this._call(y,"vacuum_clean_spot",{entity_id:i,points:[this._point],repeats:r}):void 0};case"goto":return{label:this.t("action.go_here"),icon:"mdi:map-marker-right-outline",run:this._point?()=>this._call(y,"vacuum_goto",{entity_id:i,x:this._point[0],y:this._point[1]}):void 0};default:return{label:this.t("action.start"),icon:"mdi:play",run:()=>this._call("vacuum","start",{entity_id:i})}}}_hidden(e){return!!this._config?.hide?.includes(e)}render(){return!this._config||!this._hass?m:!this.res.deviceId&&!this.res.vacuum?l`<ha-card><div class="card"><div class="alert warning" style="margin-top:12px"><ha-icon icon="mdi:robot-vacuum"></ha-icon><div class="alert-text">${this.t("error.no_device")}</div></div></div></ha-card>`:this.vacuum?l`<ha-card>
      <div class="card">
        ${this._hidden("header")?m:this._header()}
        ${this._hidden("alerts")?m:this._alerts()}
        ${this._hidden("status")?m:this._status()}
        ${this._hidden("map")?m:this._map()}
        ${this._editor.tool?this._editor.bar():l`${this._hidden("modes")?m:this._modesBar()}
              ${this._hidden("quick")?m:this._quick()}
              ${this._hidden("actions")?m:this._actions()}`}
        ${this._hidden("menu")?m:this._menu()}
      </div>
      ${this._sheet?m:this._selectMenu()}
      ${this._sheet?m:this._obstaclePanel()}
      ${this._dialog()}
    </ha-card>`:l`<ha-card><div class="card"><div class="alert warning" style="margin-top:12px"><ha-icon icon="mdi:robot-vacuum-alert"></ha-icon><div class="alert-text">${this.t("error.not_found")}</div></div></div></ha-card>`}_header(){let e=this.vacuum,i=this.st(this.eid("sensor.error")),n=e.state==="error"||_(i)&&!Gi.has(i.state),r=S.has(e.state)||!!e.attributes.washing||!!e.attributes.drying,s=n?"var(--error-color, #db4437)":r?"var(--card-accent)":"var(--state-inactive-color, #9e9e9e)",c=this.st(this.eid("sensor.state")),a=this.st(this.eid("sensor.status")),d=[_(c)?this.fmt(c):_(a)?this.fmt(a):this.fmt(e)],p=this.st(this.eid("sensor.cleaning_progress"));S.has(e.state)&&_(p)&&Number(p.state)>0&&d.push(this.fmt(p));let u=this.st(this.eid("sensor.current_room"));e.state==="cleaning"&&_(u)&&d.push(u.state);let f=this._config.name||this.res.deviceName||String(e.attributes.friendly_name??""),g=this.st(this.eid("sensor.battery_level")),h=_(g)?Number(g.state):Number(e.attributes.battery_level??e.attributes.battery),v=this.st(this.eid("binary_sensor.charging_state"))?.state==="on"||!!e.attributes.charging,b=h<=15?"var(--error-color, #db4437)":h<=30?"var(--warning-color, #ffa600)":v?"var(--success-color, #43a047)":"var(--secondary-text-color)",$=this._config.icon||(n?"mdi:robot-vacuum-alert":"mdi:robot-vacuum"),M=()=>this.moreInfo(e.entity_id);return l`<div class="tile" style="--tile-color:${s}">
      <div class="tile-main" role="button" tabindex="0" @click=${M} @keydown=${Y(M)}>
        <div class="tile-icon"><ha-icon icon=${$}></ha-icon>${n?l`<span class="badge"><ha-icon icon="mdi:exclamation-thick"></ha-icon></span>`:m}</div>
        <div class="tile-info">
          <span class="primary">${f}</span>
          <span class="secondary">${d.filter(Boolean).join(" \xB7 ")}</span>
        </div>
      </div>
      ${Number.isFinite(h)?l`<button class="battery" style="--battery-color:${b}" title=${this.t("status.battery")}
            @click=${()=>this.moreInfo(g?.entity_id??e.entity_id)}>
            <ha-icon icon=${mn(h,v)}></ha-icon>${Math.round(h)}%
          </button>`:m}
    </div>`}_alerts(){let e=[],i=this.vacuum;_(i)||e.push({type:"warning",icon:"mdi:wifi-off",title:this.t("status.offline")});let n=this.st(this.eid("sensor.error")),r=this.eid("button.clear_warning");if(_(n)&&!Gi.has(n.state)){let p=String(n.attributes.description??"");e.push({type:"error",icon:"mdi:alert-circle-outline",title:this.fmt(n),text:p&&p!==this.fmt(n)?p:void 0,entity:n.entity_id,action:r&&this.st(r)?.state!=="unavailable"?{label:this.label(r),run:()=>this.press(r)}:void 0})}else{let p=this.st(this.eid("binary_sensor.problem"));p?.state==="on"&&e.push({type:"warning",icon:"mdi:alert-outline",title:this.label(p.entity_id),text:[p.attributes.type,p.attributes.code].filter(Boolean).join(" "),entity:p.entity_id})}let s=this.st(this.eid("sensor.low_water_warning"));_(s)&&s.state!=="no_warning"&&e.push({type:"warning",icon:"mdi:water-alert-outline",title:this.fmt(s),entity:s.entity_id});for(let p of Qi){let u=this.st(this.eid(p));_(u)&&!Ji.has(u.state)&&e.push({type:"warning",icon:"mdi:alert-outline",title:`${this.label(u.entity_id)}: ${this.fmt(u)}`,entity:u.entity_id})}let c=this.st(this.eid("binary_sensor.maintenance")),a=c?.state==="on"?c.attributes.items??[]:[],d=Xe([...G.map(p=>Pt(this,p)).filter(({left:p})=>_(p)&&Number(p.state)<=5),...a.map(p=>Ye(this,p))]);return d.length&&e.push({type:"info",icon:"mdi:wrench-clock",title:this.t("sheet.maintenance"),text:d.map(p=>Ge(this,p)).join(" \xB7 "),action:{label:this.t("common.more_info"),run:()=>this._openSheet("maintenance")}}),e.length?l`<div class="alerts">
      ${e.map(p=>l`<div class="alert ${p.type}" role=${p.type==="error"?"alert":"status"}>
        <ha-icon icon=${p.icon}></ha-icon>
        <div class="alert-text" role=${p.entity?"button":m} tabindex=${p.entity?"0":m}
          @click=${()=>p.entity&&this.moreInfo(p.entity)} @keydown=${Y(()=>p.entity&&this.moreInfo(p.entity))}>
          <div class="alert-title">${p.title}</div>
          ${p.text?l`<div>${p.text}</div>`:m}
        </div>
        ${p.action?l`<button class="text-button" @click=${p.action.run}>${p.action.label}</button>`:m}
      </div>`)}
    </div>`:m}_status(){let e=this.vacuum;if(!_(e))return m;let i=[],n=(c,a,d,p)=>{let u=this.st(this.eid(c));_(u)&&i.push(l`<button class="chip" @click=${()=>this.moreInfo(u.entity_id)}>
        <ha-icon icon=${a}></ha-icon>${p?l`<span class="label">${p}</span>`:m}<span>${d??this.fmt(u)}</span>
      </button>`)},r=S.has(e.state);if(r){let c=this.st(this.eid("sensor.cleaning_progress"));_(c)&&Number(c.state)>0&&n("sensor.cleaning_progress","mdi:progress-check"),n("sensor.cleaned_area","mdi:texture-box"),n("sensor.cleaning_time","mdi:timer-outline"),e.state==="cleaning"&&n("sensor.current_room","mdi:map-marker-outline")}for(let[c,a]of[["sensor.self_wash_base_status","mdi:water-sync"],["sensor.auto_empty_status","mdi:delete-empty-outline"],["sensor.drainage_status","mdi:water-pump"],["sensor.dust_bag_drying_status","mdi:sack"]]){let d=this.st(this.eid(c));_(d)&&!cn.has(d.state)&&n(c,a)}let s=this.st(this.eid("sensor.drying_progress"));if(_(s)&&Number(s.state)>0){let c=this.st(this.eid("sensor.drying_left"));n("sensor.drying_progress","mdi:fan",`${this.fmt(s)}${_(c)?` \xB7 ${this.fmt(c)}`:""}`,this.t("status.drying"))}if(!r){let c=this.st(this.eid("sensor.cleaned_area")),a=this.st(this.eid("sensor.cleaning_time"));_(c)&&Number(c.state)>0&&n("sensor.cleaned_area","mdi:history",[this.fmt(c),_(a)?this.fmt(a):""].filter(Boolean).join(" \xB7 "),this.t("status.last_run"))}return i.length?l`<div class="chips">${i}</div>`:m}_map(){let e=this._model(),i=this.mode;if(e){let c=this._config,a=(((e.rotation??0)+(c.rotate??0))%360+360)%360,d=Ke(e.bounds,a),p=Math.min(1.8,Math.max(.8,(d.maxX-d.minX)/Math.max(1,d.maxY-d.minY))),u=c.map_height?`height:${Number(c.map_height)}px`:`height:calc(100cqw / ${p.toFixed(3)} + ${to}px)`,f="";i==="zone"?f=this._zones.length>=we?this.t("map.max_zones",{n:we}):this.t(this._zones.length?"hint.zone_edit":"hint.zone"):i==="spot"&&!this._point?f=this.t("hint.spot"):i==="goto"&&!this._point&&(f=this.t("hint.goto"));let g=i==="rooms"?this._roomChips("map-rooms"):i==="all"?this._orderStrip():m,h=this._editor.tool?this._editor.mapProps():void 0;h&&(g=m,f=h.hint);let v=this._mapExtras();return l`<div class="map-wrap">
          <dreame-card-map
            style=${u}
            .model=${e}
            .mode=${h?h.mode:i}
            .rooms=${this.rooms}
            .selected=${h?h.selected:this._selected}
            .lineTool=${!!h?.lineTool}
            .line=${h?.line}
            .zones=${h?h.zones:this._zones}
            .maxZones=${h?50:we}
            .zoneClass=${h?.zoneClass??""}
            .lines=${h?.lines??Te}
            .selectedLine=${h?.selectedLine}
            .areas=${h?.areas??Te}
            .point=${this._point}
            .extraRotation=${c.rotate??0}
            .insetBottom=${to}
            .showPath=${c.show_path!==!1}
            .showRestrictions=${!h?.hideRestrictions&&c.show_restrictions!==!1}
            .showLabels=${c.show_room_labels!==!1}
            .furniture=${c.show_furniture===!1?Te:v.furniture}
            .carpets=${c.show_furniture===!1||h?.hideCarpets?Te:v.carpets}
            .obstacles=${c.show_obstacles===!1?Te:v.obstacles}
            @obstacle-tap=${b=>this._obstaclePop.open(b.detail.id,b.detail.anchor,b.detail.keyboard)}
            .labels=${{zoomIn:this.t("map.zoom_in"),zoomOut:this.t("map.zoom_out"),fit:this.t("map.fit"),deleteZone:this.t("map.delete_zone"),editZone:this.t("map.edit_zone")}}
            @room-tap=${b=>h?this._editor.onRoomTap(b.detail.id):this._toggleRoom(b.detail.id)}
            @line-change=${b=>this._editor.onLine(b.detail.line)}
            @line-tap=${b=>this._editor.onLineTap(b.detail.index)}
            @area-tap=${b=>this._editor.onAreaTap(b.detail.index)}
            @zones-change=${b=>h?this._editor.onZones(b.detail.zones):(this._zones=b.detail.zones,this.requestUpdate())}
            @point-change=${b=>{this._point=b.detail.point,this.requestUpdate()}}
          ></dreame-card-map>
          ${h?m:this._targetTools("map-tools")}
          ${g!==m?g:f?l`<div class="map-hint">${f}</div>`:m}
        </div>
        ${e.kind==="image"?l`<div class="map-note">${this.t("map.static_hint")}</div>`:m}`}let n=!!this.eid("camera.map_data")||!!this.eid("camera.map"),r=this._loader.loading||!!this._imageLoading,s=n?l`<div class="map-wrap"><div class="map-placeholder">
          <ha-icon icon=${r?"mdi:map-clock-outline":"mdi:map-marker-off-outline"}></ha-icon>
          <span>${this.t(r?"map.loading":"map.unavailable")}</span>
          ${!r&&!this.eid("camera.map_data")?l`<span>${this.t("map.static_hint")}</span>`:m}
        </div></div>`:m;return l`${s}${this._roomChips("chips")}`}_cleaningOrder(){let e=this.rooms.filter(r=>!r.hidden),i=r=>Number(this.value(this.roomEntity(r.id,"select.order")??""));if(e.every(r=>Number.isFinite(i(r))))return[...e].sort((r,s)=>i(r)-i(s));let n=this.vacuum?.attributes.cleaning_sequence;if(Array.isArray(n)&&n.length){let r=new Map(n.map((s,c)=>[Number(s),c]));return[...e].sort((s,c)=>(r.get(s.id)??99)-(r.get(c.id)??99))}return e}_orderStrip(){let e=this._cleaningOrder();if(e.length<2)return m;let i=this.vacuum,n=!!i&&S.has(i.state),r=n?Number(i.attributes.current_segment):NaN,s=new Set(n&&Array.isArray(i.attributes.completed_segments)?i.attributes.completed_segments.map(Number):[]),c=this.t("group.order");return l`<div class="map-rooms" role="group" aria-label=${c} @wheel=${ze} @scroll=${Ee}
      @pointerdown=${Ae} @pointermove=${Me} @pointerup=${L} @pointercancel=${L}>
      <span class="strip-label" title=${c}><ha-icon icon="mdi:sort-numeric-ascending"></ha-icon><span>${c}</span></span>
      ${e.map((a,d)=>{let p=s.has(a.id);return l`<button
          class="chip ${p?"done":""}"
          aria-current=${a.id===r?"true":m}
          title=${`${d+1}. ${a.name}`}
          @click=${()=>this._openRoom(a.id)}
        >
          <span class="order ${p?"check":""}">${p?l`<ha-icon icon="mdi:check"></ha-icon>`:d+1}</span><span>${a.name}</span>
        </button>`})}
    </div>`}_onSheetSwitched(){if(this._sheet===this._shownSheet||(this._shownSheet=this._sheet,!this._sheet))return;let e=this.renderRoot.querySelector(".dialog-content");e&&(e.scrollTop=0);let i=this.renderRoot.querySelector(".dialog-tabs"),n=i?.querySelector('[aria-selected="true"]');if(i&&n){let r=n.offsetLeft-(i.clientWidth-n.offsetWidth)/2;i.scrollTo({left:Math.max(0,r),behavior:"auto"})}}_scrollStripToCurrent(){let e=this.renderRoot.querySelector('.map-rooms .chip[aria-current="true"]'),i=e?.title;if(!e||i===this._stripRoom){e||(this._stripRoom=void 0);return}this._stripRoom=i;let n=e.parentElement,r=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;n.scrollTo({left:e.offsetLeft-(n.clientWidth-e.offsetWidth)/2,behavior:r?"auto":"smooth"})}_openRoom(e){this.expanded.add(`room-${e}`),this._openSheet("rooms")}_mapExtras(){let e=this.mapCamera;if(!this._extrasCache||this._extrasCache.key!==e){let i=e?.attributes;this._extrasCache={key:e,furniture:_i(i),carpets:vi(i),obstacles:yi(i)}}return this._extrasCache}_obstaclePanel(){let e=this._mapExtras().obstacles.find(n=>n.id===this._obstaclePop.key),i=e?l`${e.picture?l`<img class="obstacle-photo" src=${e.picture} alt=${e.type??""} />`:l`<div class="obstacle-photo none"><ha-icon icon="mdi:image-off-outline"></ha-icon></div>`}
          <div class="obstacle-info">
            <strong>${e.type??this.t("obstacle.unknown")}</strong>
            <span class="muted">${[e.room,e.possibility!==void 0?this.t("obstacle.confidence",{n:e.possibility}):""].filter(Boolean).join(" \xB7 ")}</span>
            ${e.ignored?l`<span class="muted">${this.t("obstacle.ignored")}</span>`:m}
          </div>`:m;return this._obstaclePop.render(i,"dialog",e?.type??this.t("obstacle.unknown"))}_roomChips(e){let i=this.rooms.filter(n=>!n.hidden);return this.mode!=="rooms"||!i.length?m:l`<div class=${e} role="group" aria-label=${this.t("mode.rooms")} @wheel=${ze} @scroll=${Ee}
      @pointerdown=${Ae} @pointermove=${Me} @pointerup=${L} @pointercancel=${L}>
      ${i.map(n=>{let r=this._selected.indexOf(n.id);return l`<button class="chip" aria-pressed=${r>=0?"true":"false"} style="--chip-color:${ae(n.id)}" @click=${()=>this._toggleRoom(n.id)}>
          ${r>=0?l`<span class="order">${r+1}</span>`:l`<ha-icon icon=${n.icon||"mdi:home-outline"}></ha-icon>`}<span>${n.name}</span>
        </button>`})}
    </div>`}_floorChip(){let e=this.eid("select.selected_map"),i=this.st(e),n=i?.attributes.options??[];if(!e||!N(i)||n.length<2)return m;let r=this.label(e),s=this.value(e)??i.state,c=`${r}: ${this.fmt(i,s)}`,a=l`<ha-icon icon="mdi:layers-outline"></ha-icon><span class="chip-value">${this.fmt(i,s)}</span>`,d=this.vacuum;if(d&&S.has(d.state))return l`<span class="chip floor" title=${c}>${a}</span>`;if(!A)return l`<label class="chip floor" title=${c}>${a}<ha-icon class="chevron" icon="mdi:menu-down"></ha-icon>
        <select aria-label=${r} .value=${s} @change=${u=>this.setOption(e,u.target.value)}>
          ${n.map(u=>l`<option value=${u} ?selected=${u===s}>${this.fmt(i,u)}</option>`)}
        </select>
      </label>`;let p=this.menuFor===e;return l`<button class="chip floor" aria-haspopup="listbox" aria-expanded=${p?"true":"false"} aria-label=${c} title=${c}
      @click=${u=>this.openMenu(e,u.currentTarget,u.detail===0)}>
      ${a}<ha-icon class="chevron" icon=${p?"mdi:menu-up":"mdi:menu-down"}></ha-icon>
    </button>`}_targetTools(e){let i=this.mode,n=i==="rooms"||i==="zone"||i==="spot",r=this._selected.length||this._zones.length||this._point,s=this._floorChip();if(!n&&!r&&s===m)return m;let c=`${this.t("action.passes")} \xD7${this._repeats}`;return l`<div class=${e}>
      ${s}
      ${n?l`<button class="chip" aria-label=${c} title=${c} @click=${()=>{this._repeats=this._repeats%3+1,this.requestUpdate()}}>
            <ha-icon icon="mdi:repeat"></ha-icon><span>×${this._repeats}</span>
          </button>`:m}
      ${r?l`<button class="chip" aria-label=${this.t("action.clear")} title=${this.t("action.clear")} @click=${()=>this._clearSelection()}>
            <ha-icon icon="mdi:close-circle-outline"></ha-icon><span>${this.t("action.clear")}</span>
          </button>`:m}
    </div>`}_modesBar(){let e=this._modes();if(e.length<2)return m;let i=this.mode;return l`<div class="segmented" role="radiogroup">
        ${e.map(n=>l`<button class="option" role="radio" aria-checked=${i===n?"true":"false"} aria-label=${this.t(`mode.${n}`)} title=${this.t(`mode.${n}`)} @click=${()=>this._setMode(n)}>
          <ha-icon icon=${an[n]}></ha-icon><span>${this.t(`mode.${n}`)}</span>
        </button>`)}
      </div>
      ${this._model()?m:this._targetTools("chips")}`}_quick(){let e=It.map(n=>this.eid(n)).filter(n=>!!n&&N(this.st(n))),i=this.value(this.eid("switch.customized_cleaning")??"")==="on";return!e.length&&!i?m:l`<div class="quick">
      ${e.map(n=>{let r=this.st(n),s=this.label(n),c=n.startsWith("number.")?Ct(this,r,s):Tt(this,r,s);return l`<div class="quick-item"><span class="quick-label">${s}</span>${c}</div>`})}
      ${i?l`<button class="chip quick-note" @click=${()=>this._openSheet("rooms")}>
            <ha-icon icon="mdi:tune-vertical"></ha-icon><span>${this.t("rooms.customize")}</span>
          </button>`:m}
    </div>`}_actions(){let e=this.vacuum,i=this._primary(),n=this.res.vacuum,r=_(e),s=r&&S.has(e.state),c=r&&e.state!=="docked"&&e.state!=="returning";return l`<div class="actions">
      <button class="button primary" ?disabled=${!i.run} @click=${()=>i.run?.()}>
        <ha-icon icon=${i.icon}></ha-icon><span>${i.label}</span>
      </button>
      ${s?l`<button class="button icon" aria-label=${this.t("action.stop")} title=${this.t("action.stop")} @click=${()=>this._call("vacuum","stop",{entity_id:n})}>
            <ha-icon icon="mdi:stop"></ha-icon>
          </button>`:m}
      <button class="button icon" ?disabled=${!c} aria-label=${this.t("action.dock")} title=${this.t("action.dock")} @click=${()=>this._call("vacuum","return_to_base",{entity_id:n})}>
        <ha-icon icon="mdi:home-import-outline"></ha-icon>
      </button>
      <button class="button icon" ?disabled=${!r} aria-label=${this.t("action.locate")} title=${this.t("action.locate")} @click=${()=>this._call("vacuum","locate",{entity_id:n})}>
        <ha-icon icon="mdi:bell-ring-outline"></ha-icon>
      </button>
      ${this._hass?.services?.[y]?.vacuum_remote_control_move_step?l`<button class="button icon" ?disabled=${!r} aria-label=${this.t("sheet.remote")} title=${this.t("sheet.remote")} @click=${()=>this._openSheet("remote")}>
            <ha-icon icon="mdi:gamepad-round-outline"></ha-icon>
          </button>`:m}
      ${this._canEditMap()?l`<button class="button icon" ?disabled=${!r} aria-label=${this.t("edit.rooms")} title=${this.t("edit.rooms")} @click=${()=>this._editor.open("merge")}>
            <ha-icon icon="mdi:vector-square-edit"></ha-icon>
          </button>`:m}
    </div>`}_menu(){let e=G.some(r=>{let s=this.st(this.eid(`sensor.${r.key}_left`));return _(s)&&Number(s.state)<=10}),i=Qi.some(r=>{let s=this.st(this.eid(r));return _(s)&&!Ji.has(s.state)}),n={maintenance:e||this.st(this.eid("binary_sensor.maintenance"))?.state==="on",station:i};return l`<div class="menu">
      ${Ht.map(r=>l`<button class="menu-item" @click=${()=>this._openSheet(r.name)}>
        ${n[r.name]?l`<span class="dot"></span>`:m}
        <ha-icon icon=${r.icon}></ha-icon><span>${this.t(`sheet.${r.name}`)}</span>
      </button>`)}
    </div>`}_openSheet(e){this._options.close(),e!=="remote"&&this.setRemoteOn(!1),this._sheet=e,this.confirming=void 0,this.requestUpdate()}_closeSheet(){this._options.close(),this.setRemoteOn(!1),this._sheet=void 0,this.confirming=void 0,this.requestUpdate()}updated(){this._scrollStripToCurrent(),this._onSheetSwitched(),this.renderRoot.querySelectorAll(".map-rooms").forEach(Se);let e=this.renderRoot.querySelector("dialog");e&&(this._sheet&&!e.open?e.showModal():!this._sheet&&e.open&&e.close())}_selectMenu(){let e=this.menuFor,i=this.st(e),n=e?this.value(e):void 0,r=i?.attributes.options??[],s=i&&e?r.map(c=>l`<button
          class="menu-option"
          role="option"
          aria-selected=${c===n?"true":"false"}
          @click=${()=>{c!==n&&this.setOption(e,c),this._options.close()}}
        >
          <ha-icon class="menu-check" icon="mdi:check"></ha-icon><span>${this.fmt(i,c)}</span>
        </button>`):m;return this._options.render(s,"listbox",e?this.label(e):"")}_dialog(){let e=this._sheet,i=(()=>{switch(e){case"cleaning":return Fi(this);case"rooms":return Ki(this);case"station":return Zi(this);case"maintenance":return Bi(this);case"settings":return Wi(this);case"history":return Yi(this);case"remote":return Xi(this);default:return m}})();return l`<dialog
      class=${e&&e!=="remote"?"tabbed":""}
      aria-labelledby="sheet-title"
      @close=${()=>this._sheet&&this._closeSheet()}
      @click=${n=>n.target===n.currentTarget&&Date.now()-this._options.closedAt>300&&this._closeSheet()}
    >
      ${e?l`<div class="dialog-header">
              <h2 class="dialog-title" id="sheet-title">${this.t(`sheet.${e}`)}</h2>
              <button class="icon-button" aria-label=${this.t("sheet.close")} @click=${()=>this._closeSheet()}><ha-icon icon="mdi:close"></ha-icon></button>
            </div>
            ${e==="remote"?m:l`<div class="dialog-tabs" role="tablist">
                  ${Ht.map(n=>l`<button class="chip" role="tab" aria-selected=${n.name===e?"true":"false"} aria-pressed=${n.name===e?"true":"false"} @click=${()=>this._openSheet(n.name)}>
                    <ha-icon icon=${n.icon}></ha-icon><span>${this.t(`sheet.${n.name}`)}</span>
                  </button>`)}
                </div>`}
            <div class="dialog-content">${i}</div>
            ${this._selectMenu()}`:m}
    </dialog>`}};Ce.styles=[ai,Ue];var un=["header","alerts","status","map","modes","quick","actions","menu"],io={show_path:!0,show_restrictions:!0,show_room_labels:!0,show_furniture:!0,show_obstacles:!0,rotate:0,map_height:0};async function hn(){if(customElements.get("ha-form"))return;await(await(await window.loadCardHelpers?.())?.createCardElement({type:"entities",entities:[]}))?.constructor?.getConfigElement?.()}function gn(o){let t=T.map(e=>({value:e,label:w(o,`mode.${e}`)}));return[{name:"device_id",required:!0,selector:{device:{filter:{integration:y}}}},{type:"grid",name:"",schema:[{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{}}}]},{name:"color",selector:{ui_color:{include_none:!1,include_state:!1}}},{name:"modes",selector:{select:{multiple:!0,mode:"list",options:t}}},{name:"default_mode",selector:{select:{mode:"dropdown",options:t}}},{type:"expandable",name:"",flatten:!0,title:w(o,"editor.map_options"),icon:"mdi:map-outline",schema:[{name:"map_style",selector:{select:{mode:"dropdown",options:["vector","image"].map(e=>({value:e,label:w(o,`editor.map_style_${e}`)}))}}},{name:"show_room_labels",selector:{boolean:{}}},{name:"show_path",selector:{boolean:{}}},{name:"show_restrictions",selector:{boolean:{}}},{name:"show_furniture",selector:{boolean:{}}},{name:"show_obstacles",selector:{boolean:{}}},{name:"rotate",selector:{select:{mode:"dropdown",options:["0","90","180","270"].map(e=>({value:e,label:`${e}\xB0`}))}}},{name:"map_height",selector:{number:{min:0,max:1200,step:10,mode:"box",unit_of_measurement:"px"}}}]},{name:"live_camera",selector:{entity:{domain:"camera"}}},{name:"hide",selector:{select:{multiple:!0,mode:"list",options:un.map(e=>({value:e,label:w(o,`editor.section.${e}`)}))}}}]}var et=class extends HTMLElement{setConfig(t){this._config=t,this._render()}set hass(t){this._hass=t,this._render()}connectedCallback(){hn().then(()=>customElements.whenDefined("ha-form")).then(()=>this._render())}_render(){if(!this._hass||!this._config||!customElements.get("ha-form"))return;this._form||(this._form=document.createElement("ha-form"),this._form.addEventListener("value-changed",e=>this._changed(e.detail.value)),this.appendChild(this._form));let t=this._hass;this._form.hass=t,this._form.data={...io,modes:T,...this._config,rotate:String(this._config.rotate??0)},this._form.schema=gn(t),this._form.computeLabel=e=>w(t,`editor.${e.name}`)}_changed(t){let e={...t};e.rotate!==void 0&&(e.rotate=Number(e.rotate)||0),e.map_height!==void 0&&(e.map_height=Number(e.map_height)||0),Array.isArray(e.modes)&&T.every(i=>e.modes.includes(i))&&e.modes.length===T.length&&delete e.modes;for(let[i,n]of Object.entries(io))e[i]===n&&delete e[i];for(let i of Object.keys(e)){let n=e[i];(n===""||n===void 0||n===null||Array.isArray(n)&&!n.length)&&delete e[i]}this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}};var ot="dreame-card-rooms-feature",nt="dreame-card-setting-feature",rt="dreame-card-station-feature",Dt="dreame-card-setting-feature-editor",Lt="dreame-card-station-feature-editor",fn=["cleaning_mode","suction_level","cleangenius","cleaning_route","mop_pad_humidity","mop_pressure","water_temperature","washing_mode","drying_time","auto_empty_mode","self_clean_frequency","carpet_cleaning","selected_map"],Vt=E`
  :host {
    display: flex;
    align-items: center;
    gap: var(--ha-space-2, 8px);
    height: var(--feature-height, 42px);
    --accent: var(--feature-color, var(--state-vacuum-active-color, var(--teal-color, #009688)));
    --radius: var(--feature-border-radius, var(--ha-border-radius-lg, 12px));
    font-family: var(--ha-font-family-body, Roboto, Noto, sans-serif);
    color: var(--primary-text-color);
    -webkit-font-smoothing: antialiased;
  }
  button {
    font: inherit;
    color: inherit;
    background: none;
    border: none;
    margin: 0;
    padding: 0;
    cursor: pointer;
  }
  button:disabled {
    cursor: not-allowed;
    color: var(--disabled-text-color, #bdbdbd);
  }
  button:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }
  /* Neutral fill of the native features: --disabled-color at 0.2 */
  .tinted {
    position: relative;
    overflow: hidden;
  }
  .tinted::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: var(--disabled-color, #bdbdbd);
    opacity: 0.2;
    transition: opacity 180ms ease-in-out;
    pointer-events: none;
  }
  .tinted:hover:not(:disabled)::before {
    opacity: 0.3;
  }
  .tinted > * {
    position: relative;
  }
`,V=class extends z{constructor(){super(...arguments);this._resKey=[]}setConfig(e){if(!e)throw new Error("Invalid configuration");this._config=e}get entityId(){return this.context?.entity_id??this.stateObj?.entity_id}get res(){let e=this.hass,i=[e.entities,e.devices,this.entityId];return(!this._res||i.some((n,r)=>n!==this._resKey[r]))&&(this._res=ie(e,{type:"custom:dreame-card",entity:this.entityId}),this._resKey=i),this._res}st(e){return e?this.hass?.states[e]:void 0}eid(e){return this.res.global.get(e)}fmt(e,i){try{return this.hass?.formatEntityState?.(e,i)??i??e.state}catch{return i??e.state}}async call(e,i,n){try{await this.hass?.callService(e,i,n)}catch(r){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:w(this.hass,"error.service",{msg:r?.message??String(r)})},bubbles:!0,composed:!0}))}}shouldUpdate(e){if(!this.hass||!this.entityId)return!1;if(e.size!==1||!e.has("hass"))return!0;let i=e.get("hass");if(!i||i.entities!==this.hass.entities||i.locale!==this.hass.locale||i.language!==this.hass.language)return!0;let n=this.res;return[n.vacuum,...n.all].some(r=>!!r&&i.states[r]!==this.hass.states[r])}};V.properties={hass:{attribute:!1},context:{attribute:!1},stateObj:{attribute:!1},_config:{state:!0}};var pe=class extends V{constructor(){super(),this._selected=[]}static getStubConfig(){return{type:`custom:${ot}`}}willUpdate(){let t=this.hass&&this.entityId?qe(this.st(this.res.vacuum)):void 0;t!==void 0&&(this._floor!==void 0&&t!==this._floor&&(this._selected=[]),this._floor=t)}updated(){Se(this.renderRoot.querySelector(".rooms"))}toggle(t){this._selected=this._selected.includes(t)?this._selected.filter(e=>e!==t):[...this._selected,t]}clean(){!this._selected.length||!this.res.vacuum||(this.call(y,"vacuum_clean_segment",{entity_id:this.res.vacuum,segments:this._selected}),this._selected=[])}render(){let t=ne(this.hass,this.res).filter(n=>!n.hidden);if(!t.length)return m;let e=this._selected.length,i=e===1?w(this.hass,"action.clean_room"):e?w(this.hass,"action.clean_rooms",{n:e}):w(this.hass,"hint.rooms");return l`
      <div class="rooms" role="group" aria-label=${w(this.hass,"mode.rooms")} @wheel=${ze} @scroll=${Ee}
        @pointerdown=${Ae} @pointermove=${Me} @pointerup=${L} @pointercancel=${L}>
        ${t.map(n=>{let r=this._selected.indexOf(n.id);return l`<button class="room tinted ${r>=0?"on":""}" aria-pressed=${r>=0?"true":"false"} @click=${()=>this.toggle(n.id)}>
            ${r>=0?l`<span class="order">${r+1}</span>`:l`<ha-icon icon=${n.icon||"mdi:home-outline"}></ha-icon>`}<span>${n.name}</span>
          </button>`})}
      </div>
      <button class="play" ?disabled=${!e} aria-label=${i} title=${i} @click=${()=>this.clean()}><ha-icon icon="mdi:play"></ha-icon></button>
    `}};pe.properties={...V.properties,_selected:{state:!0}},pe.styles=[Vt,E`
      .rooms {
        flex: 1;
        min-width: 0;
        height: 100%;
        display: flex;
        gap: var(--ha-space-2, 8px);
        overflow-x: auto;
        scrollbar-width: none;
        overscroll-behavior-x: contain;
        /* Fade only on the sides that hide chips (see scroll.ts) */
        --fade-start: 0px;
        --fade-end: 0px;
        -webkit-mask-image: linear-gradient(to right, transparent 0, #000 var(--fade-start), #000 calc(100% - var(--fade-end)), transparent 100%);
        mask-image: linear-gradient(to right, transparent 0, #000 var(--fade-start), #000 calc(100% - var(--fade-end)), transparent 100%);
      }
      /* Mouse drag (see scroll.ts): no text selection, a closed hand while dragging */
      .rooms {
        user-select: none;
        -webkit-user-select: none;
      }
      .rooms[data-dragging],
      .rooms[data-dragging] * {
        cursor: grabbing;
      }
      .rooms[data-more-start] {
        --fade-start: 32px;
      }
      .rooms[data-more-end] {
        --fade-end: 32px;
      }
      .rooms::-webkit-scrollbar {
        display: none;
      }
      .room {
        flex: none;
        height: 100%;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 0 12px 0 10px;
        border-radius: var(--radius);
        font-size: var(--ha-font-size-m, 14px);
        font-weight: var(--ha-font-weight-medium, 500);
        white-space: nowrap;
        --mdc-icon-size: 18px;
      }
      .room ha-icon {
        color: var(--secondary-text-color);
      }
      .room.on {
        color: var(--text-primary-color, #fff);
      }
      .room.on::before {
        background: var(--accent);
        opacity: 1;
      }
      .order {
        min-width: 18px;
        height: 18px;
        border-radius: 9px;
        background: var(--text-primary-color, #fff);
        color: var(--accent);
        font-size: var(--ha-font-size-xs, 10px);
        line-height: 18px;
        text-align: center;
      }
      .play {
        flex: none;
        width: 42px;
        height: 100%;
        border-radius: var(--radius);
        display: flex;
        align-items: center;
        justify-content: center;
        background: var(--accent);
        color: var(--text-primary-color, #fff);
        --mdc-icon-size: 22px;
      }
      .play:disabled {
        background: color-mix(in srgb, var(--disabled-color, #bdbdbd) 35%, transparent);
        color: var(--disabled-text-color, #bdbdbd);
      }
    `];var Pe=class extends V{constructor(){super(...arguments);this._menu=new W(this,"select-menu")}static getStubConfig(){return{type:`custom:${nt}`,setting:"cleaning_mode"}}static getConfigElement(){return document.createElement(Dt)}get entity(){return this.st(this.eid(`select.${this._config?.setting||"cleaning_mode"}`))}render(){let e=this.entity;if(!N(e))return m;let i=oe(e,this.res.deviceName),n=e.attributes.options??[],r=this._config?.setting==="selected_map"&&S.has(this.st(this.res.vacuum)?.state??""),s=a=>{a!==e.state&&this.call("select","select_option",{entity_id:e.entity_id,option:a}),this._menu.close()},c=l`<ha-state-icon .hass=${this.hass} .stateObj=${e}></ha-state-icon><span class="name">${i}</span><span class="value">${this.fmt(e)}</span><ha-icon class="chevron" icon="mdi:menu-down"></ha-icon>`;return A?l`
      <button class="select tinted" ?disabled=${r} aria-haspopup="listbox" aria-expanded=${this._menu.key?"true":"false"} aria-label=${`${i}: ${this.fmt(e)}`}
        @click=${a=>this._menu.open(e.entity_id,a.currentTarget,a.detail===0)}>${c}</button>
      ${this._menu.render(n.map(a=>l`<button class="menu-option" role="option" aria-selected=${a===e.state?"true":"false"} @click=${()=>s(a)}>
          <ha-icon class="menu-check" icon="mdi:check"></ha-icon><span>${this.fmt(e,a)}</span>
        </button>`),"listbox",i)}
    `:l`<label class="select tinted">${c}<select aria-label=${i} ?disabled=${r} .value=${e.state} @change=${a=>s(a.target.value)}>
        ${n.map(a=>l`<option value=${a} ?selected=${a===e.state}>${this.fmt(e,a)}</option>`)}
      </select></label>`}};Pe.styles=[Vt,Ue,E`
      :host {
        --card-accent: var(--accent);
      }
      .select {
        position: relative;
        flex: 1;
        min-width: 0;
        height: 100%;
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 0 8px 0 12px;
        border-radius: var(--radius);
        text-align: start;
        --mdc-icon-size: 20px;
      }
      .select ha-state-icon {
        flex: none;
        color: var(--accent);
      }
      .name {
        flex: 1;
        min-width: 0;
        font-size: var(--ha-font-size-s, 12px);
        color: var(--secondary-text-color);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .value {
        flex: none;
        max-width: 55%;
        font-size: var(--ha-font-size-m, 14px);
        font-weight: var(--ha-font-weight-medium, 500);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .chevron {
        flex: none;
        color: var(--secondary-text-color);
      }
      .select select {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        opacity: 0;
        font-size: 16px;
        cursor: pointer;
      }
    `];var me=class extends V{static getStubConfig(){return{type:`custom:${rt}`}}static getConfigElement(){return document.createElement(Lt)}get buttons(){let e=(this._config?.actions?.length?this._config.actions.map(i=>`button.${i}`):de).map(i=>this.st(this.eid(i))).filter(i=>!!i&&i.state!=="unavailable");return this._config?.actions?.length?e:e.slice(0,4)}press(t){this.call("button","press",{entity_id:t.entity_id}),this._pressed=t.entity_id,window.clearTimeout(this._timer),this._timer=window.setTimeout(()=>this._pressed=void 0,1500)}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._timer)}render(){let t=this.buttons;return!t.length||!_(this.st(this.res.vacuum))?m:l`${t.map(e=>{let i=oe(e,this.res.deviceName);return l`<button class="action tinted ${this._pressed===e.entity_id?"pressed":""}" aria-label=${i} title=${i} @click=${()=>this.press(e)}>
        <ha-state-icon .hass=${this.hass} .stateObj=${e}></ha-state-icon>
      </button>`})}`}};me.properties={...V.properties,_pressed:{state:!0}},me.styles=[Vt,E`
      .action {
        flex: 1 1 0;
        min-width: 0;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: var(--radius);
        --mdc-icon-size: 22px;
      }
      .action.pressed {
        color: var(--text-primary-color, #fff);
      }
      .action.pressed::before {
        background: var(--accent);
        opacity: 1;
      }
    `];var tt=class extends HTMLElement{setConfig(t){this._config=t,this.render()}set hass(t){this._hass=t,this.render()}connectedCallback(){customElements.whenDefined("ha-form").then(()=>this.render())}render(){!this._hass||!this._config||!customElements.get("ha-form")||(this._form||(this._form=document.createElement("ha-form"),this._form.addEventListener("value-changed",t=>{let e={...this._config,...t.detail.value};this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}),this.appendChild(this._form)),this._form.hass=this._hass,this._form.data={setting:"cleaning_mode",...this._config},this._form.schema=[{name:"setting",required:!0,selector:{select:{mode:"dropdown",options:fn.map(t=>({value:t,label:te(t)}))}}}],this._form.computeLabel=()=>w(this._hass,"editor.setting"))}},it=class extends HTMLElement{constructor(){super(...arguments);this._optionsKey=[]}setConfig(e){this._config=e,this.render()}set hass(e){this._hass=e,this.render()}set context(e){this._context=e,this.render()}set stateObj(e){this._stateObj=e,this.render()}connectedCallback(){customElements.whenDefined("ha-form").then(()=>this.render())}get entityId(){return this._context?.entity_id??this._stateObj?.entity_id}get stationOptions(){let e=this._hass,i=[e.entities,e.devices,e.language,this.entityId];if(!this._options||i.some((n,r)=>n!==this._optionsKey[r])){let n=ie(e,{type:"custom:dreame-card",entity:this.entityId}),r=[];for(let s of de){let c=e.states[n.global.get(s)??""];c&&r.push({value:s.slice(7),label:oe(c,n.deviceName)})}this._options=r.length?r:de.map(s=>({value:s.slice(7),label:te(s.slice(7))})),this._optionsKey=i}return this._options}render(){if(!this._hass||!this._config||!customElements.get("ha-form"))return;this._form||(this._form=document.createElement("ha-form"),this._form.addEventListener("value-changed",n=>this.changed(n.detail.value?.actions)),this.appendChild(this._form));let e=this._config.actions??[],i=[...this.stationOptions];for(let n of e)i.some(r=>r.value===n)||i.push({value:n,label:te(n)});this._form.hass=this._hass,this._form.data={actions:e},this._form.schema=[{name:"actions",selector:{select:{multiple:!0,mode:"list",options:i}}}],this._form.computeLabel=()=>w(this._hass,"editor.station_actions"),this._form.computeHelper=()=>w(this._hass,"editor.station_actions_helper")}changed(e){let i={...this._config},n=Array.isArray(e)?e.map(String):[];if(n.length){let r=[...this.stationOptions.map(s=>s.value),...this._config?.actions??[]];i.actions=n.sort((s,c)=>r.indexOf(s)-r.indexOf(c))}else delete i.actions;this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:i},bubbles:!0,composed:!0}))}};function oo(o,t){let e=typeof o?.entity_id=="string"?o.entity_id:t?.entity_id;if(typeof e!="string"||!e.startsWith("vacuum."))return!1;let i=o?.entities?.[e]?.platform;return i===void 0||i===y}var bn="dreame-card-map";function no(){let o=window.customElements,t=[[bn,se],[Nt,et],[ot,pe],[nt,Pe],[Dt,tt],[rt,me],[Lt,it],[Qe,Ce]];for(let[e,i]of t)o.get(e)||o.define(e,i)}window.customElements.get("home-assistant")||window.customElements.get("hc-main")?no():Promise.race([window.customElements.whenDefined("home-assistant"),window.customElements.whenDefined("hc-main"),new Promise(o=>setTimeout(o,3e4))]).then(no);var U=window;U.customCards=U.customCards||[];U.customCards.some(o=>o.type===Qe)||U.customCards.push({type:Qe,name:"Dreame Card",description:"Map, cleaning, station and maintenance of Dreame robots (dreame-vacuum integration).",preview:!0,documentationURL:"https://github.com/fabioscarparo/dreame-vacuum-card"});U.customCardFeatures=U.customCardFeatures||[];for(let o of[{type:ot,name:"Dreame Card rooms",configurable:!1},{type:nt,name:"Dreame Card setting",configurable:!0},{type:rt,name:"Dreame Card station",configurable:!0}])U.customCardFeatures.some(t=>t.type===o.type)||U.customCardFeatures.push({...o,supported:oo});console.info(`%c DREAME-CARD %c ${Je} `,"color: #fff; background: #009688; font-weight: 500","");
