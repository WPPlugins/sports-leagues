/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	// The require scope
/******/ 	var __webpack_require__ = {};
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/************************************************************************/

;// external ["wp","blocks"]
const external_wp_blocks_namespaceObject = window["wp"]["blocks"];
;// external "React"
const external_React_namespaceObject = window["React"];
;// external ["wp","blockEditor"]
const external_wp_blockEditor_namespaceObject = window["wp"]["blockEditor"];
;// external ["wp","components"]
const external_wp_components_namespaceObject = window["wp"]["components"];
;// external ["wp","serverSideRender"]
const external_wp_serverSideRender_namespaceObject = window["wp"]["serverSideRender"];
var external_wp_serverSideRender_default = /*#__PURE__*/__webpack_require__.n(external_wp_serverSideRender_namespaceObject);
;// external ["wp","element"]
const external_wp_element_namespaceObject = window["wp"]["element"];
;// external ["wp","compose"]
const external_wp_compose_namespaceObject = window["wp"]["compose"];
;// external ["wp","hooks"]
const external_wp_hooks_namespaceObject = window["wp"]["hooks"];
;// ./src/blocks/components/sl-selector/index.js

/**
 * WordPress dependencies
 */





/**
 * Internal dependencies
 */

function UnforwardedTextControl(props, ref) {
  const {
    __nextHasNoMarginBottom,
    label,
    hideLabelFromVision,
    value,
    help,
    className,
    onChange,
    type = 'text',
    slContext = 'tournament',
    isSingle = 'yes',
    ...additionalProps
  } = props;
  const instanceId = (0,external_wp_compose_namespaceObject.useInstanceId)(SLSelector);
  const id = `inspector-text-control-${instanceId}`;
  const onChangeValue = event => {
    onChange(event.target.value);
  };
  const inputRef = (0,external_wp_element_namespaceObject.useRef)(null);
  (0,external_wp_element_namespaceObject.useEffect)(() => {
    const myInputRef = inputRef.current;
    const handler = e => onChange(e.target.value);
    myInputRef.addEventListener('update-x-sl-selector', handler);
    return () => {
      myInputRef.removeEventListener('update-x-sl-selector', handler);
    };
  }, []);
  return (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.BaseControl, {
    __nextHasNoMarginBottom: __nextHasNoMarginBottom,
    label: label,
    hideLabelFromVision: hideLabelFromVision,
    id: id,
    help: help,
    className: className
  }, (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.Flex, null, (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.FlexBlock, null, (0,external_React_namespaceObject.createElement)("input", {
    className: "components-text-control__input",
    type: type,
    id: id,
    value: value,
    onChange: onChangeValue,
    "aria-describedby": !!help ? id + '__help' : undefined,
    ref: inputRef,
    ...additionalProps
  })), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.FlexItem, null, (0,external_React_namespaceObject.createElement)("button", {
    onClick: () => window.anwpSLAdminStore.openModalReact(slContext, inputRef, 'no' !== isSingle),
    type: "button",
    className: "button"
  }, (0,external_React_namespaceObject.createElement)("span", {
    className: "dashicons dashicons-search"
  }))), (0,external_wp_hooks_namespaceObject.applyFilters)('anwpSl.slSelector.placeholderBtn', '', props)));
}

/**
 * TextControl components let users enter and edit text.
 *
 * ```jsx
 * import { TextControl } from '@wordpress/components';
 * import { useState } from '@wordpress/element';
 *
 * const MyTextControl = () => {
 *   const [ className, setClassName ] = useState( '' );
 *
 *   return (
 *     <TextControl
 *       label="Additional CSS Class"
 *       value={ className }
 *       onChange={ ( value ) => setClassName( value ) }
 *     />
 *   );
 * };
 * ```
 */
const SLSelector = (0,external_wp_element_namespaceObject.forwardRef)(UnforwardedTextControl);
/* harmony default export */ const sl_selector = (SLSelector);
;// ./src/blocks/core/tournament-header/edit.js






function Edit({
  attributes,
  setAttributes,
  name
}) {
  const blockProps = (0,external_wp_blockEditor_namespaceObject.useBlockProps)();

  // block preview
  if (attributes.preview && AnWP_SL_Blocks_Preview[name]) {
    return (0,external_React_namespaceObject.createElement)("div", {
      className: "anwp-sl-blocks-preview"
    }, (0,external_React_namespaceObject.createElement)("img", {
      src: AnWP_SL_Blocks_Preview[name],
      alt: "block preview"
    }));
  }
  return (0,external_React_namespaceObject.createElement)(external_wp_element_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)(external_wp_blockEditor_namespaceObject.InspectorControls, null, (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.PanelBody, {
    opened: true,
    initialOpen: true
  }, (0,external_React_namespaceObject.createElement)(sl_selector, {
    label: "Tournament ID",
    value: attributes.tournament_id,
    onChange: val => setAttributes({
      tournament_id: val
    })
  }), (0,external_React_namespaceObject.createElement)(sl_selector, {
    label: "Stage ID",
    value: attributes.stage_id,
    onChange: val => setAttributes({
      stage_id: val
    }),
    isSingle: "no",
    slContext: "stage"
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.ToggleControl, {
    label: "Title as a link",
    checked: attributes.title_as_link,
    onChange: val => setAttributes({
      title_as_link: val
    })
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.ToggleControl, {
    label: "Season Selector",
    checked: attributes.season_selector,
    onChange: val => setAttributes({
      season_selector: val
    })
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.SelectControl, {
    label: "Tournament Title in Header",
    value: attributes.title_field,
    onChange: val => setAttributes({
      title_field: val
    }),
    options: [{
      label: 'Tournament Title',
      value: ''
    }, {
      label: 'League Name',
      value: 'league'
    }]
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.TextControl, {
    label: "Custom Title",
    value: attributes.title,
    onChange: val => setAttributes({
      title: val
    })
  }))), (0,external_React_namespaceObject.createElement)("div", {
    ...blockProps
  }, (0,external_React_namespaceObject.createElement)((external_wp_serverSideRender_default()), {
    block: name,
    attributes: attributes
  })));
}
;// ./src/blocks/core/tournament-header/save.js
function save() {
  return null;
}
;// ./src/blocks/core/tournament-header/block.js
/**
 * WordPress dependencies
 */


/**
 * Internal dependencies
 */


(0,external_wp_blocks_namespaceObject.registerBlockType)('anwp-sl/tournament-header', {
  edit: Edit,
  save: save
});
;// ./src/blocks/core/game-countdown/edit.js







function edit_Edit({
  attributes,
  setAttributes,
  name
}) {
  const memoizedSSR = (0,external_wp_element_namespaceObject.useMemo)(() => {
    return (0,external_React_namespaceObject.createElement)((external_wp_serverSideRender_default()), {
      block: name,
      attributes: attributes,
      className: "sl-block-wrapper--game-countdown"
    });
  }, [attributes]);
  const ref = (0,external_wp_compose_namespaceObject.useRefEffect)(block => {
    const observer = new MutationObserver((mutations, observer) => {
      for (let mutation of mutations) {
        for (let node of mutation.addedNodes) {
          if (node.tagName === 'DIV' && node.classList.contains('sl-block-wrapper--game-countdown')) {
            // The public bundles run in the editor canvas: read their hooks off the canvas window.
            const {
              defaultView
            } = node.ownerDocument;
            defaultView.anwpSLHooks && defaultView.anwpSLHooks.doAction('on.countdown.newLoaded', node);
          }
        }
      }
    });
    observer.observe(block, {
      childList: true,
      subtree: false
    });
    return () => {
      observer.disconnect();
    };
  }, []);
  const blockProps = (0,external_wp_blockEditor_namespaceObject.useBlockProps)({
    ref
  });

  // block preview
  if (attributes.preview && AnWP_SL_Blocks_Preview[name]) {
    return (0,external_React_namespaceObject.createElement)("div", {
      className: "anwp-sl-blocks-preview"
    }, (0,external_React_namespaceObject.createElement)("img", {
      src: AnWP_SL_Blocks_Preview[name],
      alt: "block preview"
    }));
  }
  return (0,external_React_namespaceObject.createElement)(external_wp_element_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)(external_wp_blockEditor_namespaceObject.InspectorControls, null, (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.PanelBody, {
    opened: true,
    initialOpen: true
  }, (0,external_React_namespaceObject.createElement)(sl_selector, {
    label: "Team ID",
    value: attributes.team_id,
    onChange: val => setAttributes({
      team_id: val
    }),
    slContext: "team"
  }), (0,external_React_namespaceObject.createElement)(sl_selector, {
    label: "Tournament ID",
    value: attributes.tournament_id,
    onChange: val => setAttributes({
      tournament_id: val
    }),
    isSingle: "no"
  }), (0,external_React_namespaceObject.createElement)(sl_selector, {
    label: "Season ID",
    value: attributes.season_id,
    onChange: val => setAttributes({
      season_id: val
    }),
    slContext: "season"
  }), (0,external_React_namespaceObject.createElement)(sl_selector, {
    label: "Exclude IDs",
    value: attributes.exclude_ids,
    onChange: val => setAttributes({
      exclude_ids: val
    }),
    isSingle: "no",
    slContext: "game"
  }), (0,external_React_namespaceObject.createElement)(sl_selector, {
    label: "Include IDs",
    value: attributes.include_ids,
    onChange: val => setAttributes({
      include_ids: val
    }),
    isSingle: "no",
    slContext: "game"
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.RangeControl, {
    initialPosition: 0,
    label: "Offset",
    value: attributes.offset ? Number(attributes.offset) : '',
    max: 10,
    min: 0,
    onChange: val => setAttributes({
      offset: String(val)
    })
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.__experimentalNumberControl, {
    label: "Custom Label Font Size (px)",
    value: attributes.label_size,
    onChange: val => setAttributes({
      label_size: val
    })
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.__experimentalNumberControl, {
    label: "Custom Value Font Size (px)",
    value: attributes.value_size,
    onChange: val => setAttributes({
      value_size: val
    })
  }))), (0,external_React_namespaceObject.createElement)("div", {
    ...blockProps
  }, memoizedSSR));
}
;// ./src/blocks/core/game-countdown/save.js
function save_save() {
  return null;
}
;// ./src/blocks/core/game-countdown/block.js
/**
 * WordPress dependencies
 */


/**
 * Internal dependencies
 */


(0,external_wp_blocks_namespaceObject.registerBlockType)('anwp-sl/game-countdown', {
  edit: edit_Edit,
  save: save_save
});
;// ./src/blocks/core/next-game/edit.js






function next_game_edit_Edit({
  attributes,
  setAttributes,
  name
}) {
  const blockProps = (0,external_wp_blockEditor_namespaceObject.useBlockProps)();

  // block preview
  if (attributes.preview && AnWP_SL_Blocks_Preview[name]) {
    return (0,external_React_namespaceObject.createElement)("div", {
      className: "anwp-sl-blocks-preview"
    }, (0,external_React_namespaceObject.createElement)("img", {
      src: AnWP_SL_Blocks_Preview[name],
      alt: "block preview"
    }));
  }
  return (0,external_React_namespaceObject.createElement)(external_wp_element_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)(external_wp_blockEditor_namespaceObject.InspectorControls, null, (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.PanelBody, {
    opened: true,
    initialOpen: true
  }, (0,external_React_namespaceObject.createElement)(sl_selector, {
    label: "Team ID",
    value: attributes.team_id,
    onChange: val => setAttributes({
      team_id: val
    }),
    slContext: "team"
  }), (0,external_React_namespaceObject.createElement)(sl_selector, {
    label: "Tournament ID",
    value: attributes.tournament_id,
    onChange: val => setAttributes({
      tournament_id: val
    }),
    isSingle: "no"
  }), (0,external_React_namespaceObject.createElement)(sl_selector, {
    label: "Stage ID",
    value: attributes.stage_id,
    onChange: val => setAttributes({
      stage_id: val
    }),
    isSingle: "no",
    slContext: "stage"
  }), (0,external_React_namespaceObject.createElement)(sl_selector, {
    label: "Season ID",
    value: attributes.season_id,
    onChange: val => setAttributes({
      season_id: val
    }),
    slContext: "season"
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.ToggleControl, {
    label: "Show Team Name",
    checked: attributes.show_team_name,
    onChange: val => setAttributes({
      show_team_name: val
    })
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.TextControl, {
    label: "Game link text",
    value: attributes.game_link_text,
    onChange: val => setAttributes({
      game_link_text: val
    })
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.RangeControl, {
    initialPosition: 50,
    label: "Max Logo Width",
    max: 350,
    min: 0,
    value: attributes.max_size ? Number(attributes.max_size) : '',
    onChange: val => setAttributes({
      max_size: String(val)
    })
  }), (0,external_React_namespaceObject.createElement)(sl_selector, {
    label: "Exclude IDs",
    value: attributes.exclude_ids,
    onChange: val => setAttributes({
      exclude_ids: val
    }),
    isSingle: "no",
    slContext: "team"
  }), (0,external_React_namespaceObject.createElement)(sl_selector, {
    label: "Include IDs",
    value: attributes.include_ids,
    onChange: val => setAttributes({
      include_ids: val
    }),
    isSingle: "no",
    slContext: "team"
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.RangeControl, {
    initialPosition: 0,
    label: "Offset",
    value: attributes.offset ? Number(attributes.offset) : 0,
    max: 10,
    min: 0,
    onChange: val => setAttributes({
      offset: Number(val)
    })
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.RangeControl, {
    initialPosition: 1,
    label: "Limit",
    value: attributes.limit ? Number(attributes.limit) : 1,
    max: 10,
    min: 1,
    onChange: val => setAttributes({
      limit: Number(val)
    })
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.ToggleControl, {
    label: "Transparent Background",
    checked: attributes.transparent_bg,
    onChange: val => setAttributes({
      transparent_bg: val
    })
  }), (0,external_React_namespaceObject.createElement)(sl_selector, {
    label: "Team A",
    value: attributes.team_a,
    onChange: val => setAttributes({
      team_a: val
    }),
    slContext: "team"
  }), (0,external_React_namespaceObject.createElement)(sl_selector, {
    label: "Team B",
    value: attributes.team_b,
    onChange: val => setAttributes({
      team_b: val
    }),
    slContext: "team"
  }))), (0,external_React_namespaceObject.createElement)("div", {
    ...blockProps
  }, (0,external_React_namespaceObject.createElement)((external_wp_serverSideRender_default()), {
    block: name,
    attributes: attributes
  })));
}
;// ./src/blocks/core/next-game/save.js
function next_game_save_save() {
  return null;
}
;// ./src/blocks/core/next-game/block.js
/**
 * WordPress dependencies
 */


/**
 * Internal dependencies
 */


(0,external_wp_blocks_namespaceObject.registerBlockType)('anwp-sl/next-game', {
  edit: next_game_edit_Edit,
  save: next_game_save_save
});
;// ./src/blocks/core/last-game/edit.js






function last_game_edit_Edit({
  attributes,
  setAttributes,
  name
}) {
  const blockProps = (0,external_wp_blockEditor_namespaceObject.useBlockProps)();

  // block preview
  if (attributes.preview && AnWP_SL_Blocks_Preview[name]) {
    return (0,external_React_namespaceObject.createElement)("div", {
      className: "anwp-sl-blocks-preview"
    }, (0,external_React_namespaceObject.createElement)("img", {
      src: AnWP_SL_Blocks_Preview[name],
      alt: "block preview"
    }));
  }
  return (0,external_React_namespaceObject.createElement)(external_wp_element_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)(external_wp_blockEditor_namespaceObject.InspectorControls, null, (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.PanelBody, {
    opened: true,
    initialOpen: true
  }, (0,external_React_namespaceObject.createElement)(sl_selector, {
    label: "Team ID",
    value: attributes.team_id,
    onChange: val => setAttributes({
      team_id: val
    }),
    slContext: "team"
  }), (0,external_React_namespaceObject.createElement)(sl_selector, {
    label: "Tournament ID",
    value: attributes.tournament_id,
    onChange: val => setAttributes({
      tournament_id: val
    }),
    isSingle: "no"
  }), (0,external_React_namespaceObject.createElement)(sl_selector, {
    label: "Stage ID",
    value: attributes.stage_id,
    onChange: val => setAttributes({
      stage_id: val
    }),
    isSingle: "no",
    slContext: "stage"
  }), (0,external_React_namespaceObject.createElement)(sl_selector, {
    label: "Season ID",
    value: attributes.season_id,
    onChange: val => setAttributes({
      season_id: val
    }),
    slContext: "season"
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.ToggleControl, {
    label: "Show Team Name",
    checked: attributes.show_team_name,
    onChange: val => setAttributes({
      show_team_name: val
    })
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.TextControl, {
    label: "Game link text",
    value: attributes.game_link_text,
    onChange: val => setAttributes({
      game_link_text: val
    })
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.RangeControl, {
    initialPosition: 50,
    label: "Max Logo Width",
    max: 350,
    min: 0,
    value: attributes.max_size ? Number(attributes.max_size) : '',
    onChange: val => setAttributes({
      max_size: String(val)
    })
  }), (0,external_React_namespaceObject.createElement)(sl_selector, {
    label: "Exclude IDs",
    value: attributes.exclude_ids,
    onChange: val => setAttributes({
      exclude_ids: val
    }),
    isSingle: "no",
    slContext: "team"
  }), (0,external_React_namespaceObject.createElement)(sl_selector, {
    label: "Include IDs",
    value: attributes.include_ids,
    onChange: val => setAttributes({
      include_ids: val
    }),
    isSingle: "no",
    slContext: "team"
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.RangeControl, {
    initialPosition: 0,
    label: "Offset",
    value: attributes.offset ? Number(attributes.offset) : 0,
    max: 10,
    min: 0,
    onChange: val => setAttributes({
      offset: Number(val)
    })
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.RangeControl, {
    initialPosition: 1,
    label: "Limit",
    value: attributes.limit ? Number(attributes.limit) : 1,
    max: 10,
    min: 1,
    onChange: val => setAttributes({
      limit: Number(val)
    })
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.ToggleControl, {
    label: "Transparent Background",
    checked: attributes.transparent_bg,
    onChange: val => setAttributes({
      transparent_bg: val
    })
  }), (0,external_React_namespaceObject.createElement)(sl_selector, {
    label: "Team A",
    value: attributes.team_a,
    onChange: val => setAttributes({
      team_a: val
    }),
    slContext: "team"
  }), (0,external_React_namespaceObject.createElement)(sl_selector, {
    label: "Team B",
    value: attributes.team_b,
    onChange: val => setAttributes({
      team_b: val
    }),
    slContext: "team"
  }))), (0,external_React_namespaceObject.createElement)("div", {
    ...blockProps
  }, (0,external_React_namespaceObject.createElement)((external_wp_serverSideRender_default()), {
    block: name,
    attributes: attributes
  })));
}
;// ./src/blocks/core/last-game/save.js
function last_game_save_save() {
  return null;
}
;// ./src/blocks/core/last-game/block.js
/**
 * WordPress dependencies
 */


/**
 * Internal dependencies
 */


(0,external_wp_blocks_namespaceObject.registerBlockType)('anwp-sl/last-game', {
  edit: last_game_edit_Edit,
  save: last_game_save_save
});
;// ./src/blocks/core/teams/edit.js






function teams_edit_Edit({
  attributes,
  setAttributes,
  name
}) {
  const blockProps = (0,external_wp_blockEditor_namespaceObject.useBlockProps)();

  // block preview
  if (attributes.preview && AnWP_SL_Blocks_Preview[name]) {
    return (0,external_React_namespaceObject.createElement)("div", {
      className: "anwp-sl-blocks-preview"
    }, (0,external_React_namespaceObject.createElement)("img", {
      src: AnWP_SL_Blocks_Preview[name],
      alt: "block preview"
    }));
  }
  return (0,external_React_namespaceObject.createElement)(external_wp_element_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)(external_wp_blockEditor_namespaceObject.InspectorControls, null, (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.PanelBody, {
    opened: true,
    initialOpen: true
  }, (0,external_React_namespaceObject.createElement)(sl_selector, {
    label: "Tournament ID",
    value: attributes.tournament_id,
    onChange: val => setAttributes({
      tournament_id: val
    })
  }), (0,external_React_namespaceObject.createElement)(sl_selector, {
    label: "Stage ID",
    value: attributes.stage_id,
    onChange: val => setAttributes({
      stage_id: val
    }),
    slContext: "stage"
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.SelectControl, {
    label: "Logo Size",
    value: attributes.logo_size,
    onChange: logo_size => setAttributes({
      logo_size
    }),
    options: [{
      value: '',
      label: 'Small'
    }, {
      value: 'big',
      label: 'Big'
    }]
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.ToggleControl, {
    label: "Show Team Name",
    checked: attributes.show_team_name,
    onChange: val => setAttributes({
      show_team_name: val
    })
  }), attributes.show_team_name && (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.SelectControl, {
    label: "Team Title",
    value: attributes.team_title,
    onChange: team_title => setAttributes({
      team_title
    }),
    options: [{
      value: '',
      label: 'Abbreviation'
    }, {
      value: 'title',
      label: 'Title'
    }]
  }), attributes.show_team_name && (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.__experimentalNumberControl, {
    label: "Team Title Font Size (px)",
    value: attributes.text_size,
    onChange: val => setAttributes({
      text_size: val
    })
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.SelectControl, {
    label: "Layout",
    value: attributes.layout,
    onChange: layout => setAttributes({
      layout
    }),
    options: [{
      value: '',
      label: 'Grid'
    }, {
      value: 'list',
      label: 'List'
    }]
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.RangeControl, {
    initialPosition: 50,
    label: "Width",
    max: 350,
    min: 0,
    value: attributes.width ? Number(attributes.width) : '',
    onChange: val => setAttributes({
      width: String(val)
    })
  }), (0,external_React_namespaceObject.createElement)(sl_selector, {
    label: "Exclude IDs",
    value: attributes.exclude_ids,
    onChange: val => setAttributes({
      exclude_ids: val
    }),
    isSingle: "no",
    slContext: "team"
  }), (0,external_React_namespaceObject.createElement)(sl_selector, {
    label: "Include IDs",
    value: attributes.include_ids,
    onChange: val => setAttributes({
      include_ids: val
    }),
    isSingle: "no",
    slContext: "team"
  }))), (0,external_React_namespaceObject.createElement)("div", {
    ...blockProps
  }, (0,external_React_namespaceObject.createElement)((external_wp_serverSideRender_default()), {
    block: name,
    attributes: attributes
  })));
}
;// ./src/blocks/core/teams/save.js
function teams_save_save() {
  return null;
}
;// ./src/blocks/core/teams/block.js
/**
 * WordPress dependencies
 */


/**
 * Internal dependencies
 */


(0,external_wp_blocks_namespaceObject.registerBlockType)('anwp-sl/teams', {
  edit: teams_edit_Edit,
  save: teams_save_save
});
;// ./src/blocks/core/games/edit.js






function games_edit_Edit({
  attributes,
  setAttributes,
  name
}) {
  const blockProps = (0,external_wp_blockEditor_namespaceObject.useBlockProps)();

  // block preview
  if (attributes.preview && AnWP_SL_Blocks_Preview[name]) {
    return (0,external_React_namespaceObject.createElement)("div", {
      className: "anwp-sl-blocks-preview"
    }, (0,external_React_namespaceObject.createElement)("img", {
      src: AnWP_SL_Blocks_Preview[name],
      alt: "block preview"
    }));
  }
  return (0,external_React_namespaceObject.createElement)(external_wp_element_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)(external_wp_blockEditor_namespaceObject.InspectorControls, null, (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.PanelBody, {
    opened: true,
    initialOpen: true
  }, (0,external_React_namespaceObject.createElement)(sl_selector, {
    label: "Tournament ID",
    value: attributes.tournament_id,
    onChange: val => setAttributes({
      tournament_id: val
    }),
    isSingle: "no"
  }), (0,external_React_namespaceObject.createElement)(sl_selector, {
    label: "Stage ID",
    value: attributes.stage_id,
    onChange: val => setAttributes({
      stage_id: val
    }),
    isSingle: "no",
    slContext: "stage"
  }), (0,external_React_namespaceObject.createElement)(sl_selector, {
    label: "Season ID",
    value: attributes.season_id,
    onChange: val => setAttributes({
      season_id: val
    }),
    slContext: "season"
  }), (0,external_React_namespaceObject.createElement)(sl_selector, {
    label: "League ID",
    value: attributes.league_id,
    onChange: val => setAttributes({
      league_id: val
    }),
    slContext: "league"
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.TextControl, {
    label: "Group ID",
    value: attributes.group_id,
    onChange: val => setAttributes({
      group_id: val
    })
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.TextControl, {
    label: "Round ID",
    value: attributes.round_id,
    onChange: val => setAttributes({
      round_id: val
    })
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.TextControl, {
    label: "Date From (YYYY-MM-DD)",
    value: attributes.date_from,
    onChange: val => setAttributes({
      date_from: val
    })
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.TextControl, {
    label: "Date To (YYYY-MM-DD)",
    value: attributes.date_to,
    onChange: val => setAttributes({
      date_to: val
    })
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.SelectControl, {
    label: "Game Status",
    value: attributes.finished,
    onChange: finished => setAttributes({
      finished
    }),
    options: [{
      value: '1',
      label: 'Finished'
    }, {
      value: '0',
      label: 'Upcoming'
    }]
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.TextControl, {
    label: "Venue ID",
    value: attributes.venue_id,
    onChange: val => setAttributes({
      venue_id: val
    })
  }), (0,external_React_namespaceObject.createElement)(sl_selector, {
    label: "Filter By Teams",
    value: attributes.filter_by_team,
    isSingle: "no",
    onChange: val => setAttributes({
      filter_by_team: val
    }),
    slContext: "team"
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.TextControl, {
    label: "Filter By GameDay",
    value: attributes.filter_by_game_day,
    onChange: val => setAttributes({
      filter_by_game_day: val
    })
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.TextControl, {
    label: "Dynamic days filter",
    help: "For example: \"-2\" from 2 days ago and newer; \"2\" from day after tomorrow and newer",
    value: attributes.days_offset,
    onChange: val => setAttributes({
      days_offset: val
    })
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.TextControl, {
    label: "Dynamic days filter to",
    help: "For example: \"1\" till tomorrow (tomorrow not included)",
    value: attributes.days_offset_to,
    onChange: val => setAttributes({
      days_offset_to: val
    })
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.RangeControl, {
    initialPosition: 10,
    label: "Games Limit",
    value: attributes.limit ? Number(attributes.limit) : 1,
    max: 10,
    min: 1,
    onChange: val => setAttributes({
      limit: Number(val)
    })
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.SelectControl, {
    label: "Sort By Date",
    value: attributes.sort_by_date,
    onChange: sort_by_date => setAttributes({
      sort_by_date
    }),
    options: [{
      value: '',
      label: 'none'
    }, {
      value: 'asc',
      label: 'Ascending'
    }, {
      value: 'desc',
      label: 'Descending'
    }]
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.SelectControl, {
    label: "Sort By GameDay",
    value: attributes.sort_by_game_day,
    onChange: sort_by_game_day => setAttributes({
      sort_by_game_day
    }),
    options: [{
      value: '',
      label: 'none'
    }, {
      value: 'asc',
      label: 'Ascending'
    }, {
      value: 'desc',
      label: 'Descending'
    }]
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.SelectControl, {
    label: "Group By",
    value: attributes.group_by,
    onChange: group_by => setAttributes({
      group_by
    }),
    options: [{
      value: '',
      label: 'none'
    }, {
      value: 'day',
      label: 'Day'
    }, {
      value: 'month',
      label: 'Month'
    }, {
      value: 'gameday',
      label: 'GameDay'
    }, {
      value: 'stage',
      label: 'Stage'
    }]
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.ToggleControl, {
    label: "Show team logo",
    checked: attributes.show_team_logo,
    onChange: val => setAttributes({
      show_team_logo: val
    })
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.ToggleControl, {
    label: "Show game datetime",
    checked: attributes.show_game_datetime,
    onChange: val => setAttributes({
      show_game_datetime: val
    })
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.ToggleControl, {
    label: "Show tournament logo",
    checked: attributes.tournament_logo,
    onChange: val => setAttributes({
      tournament_logo: val
    })
  }), (0,external_React_namespaceObject.createElement)(sl_selector, {
    label: "Show Outcome for team ID",
    value: attributes.outcome_id,
    onChange: val => setAttributes({
      outcome_id: val
    }),
    slContext: "team"
  }), (0,external_React_namespaceObject.createElement)(sl_selector, {
    label: "Exclude IDs",
    value: attributes.exclude_ids,
    onChange: val => setAttributes({
      exclude_ids: val
    }),
    isSingle: "no",
    slContext: "game"
  }), (0,external_React_namespaceObject.createElement)(sl_selector, {
    label: "Include IDs",
    value: attributes.include_ids,
    onChange: val => setAttributes({
      include_ids: val
    }),
    isSingle: "no",
    slContext: "game"
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.ToggleControl, {
    label: "Show Load More",
    checked: attributes.show_load_more,
    onChange: val => setAttributes({
      show_load_more: val
    })
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.SelectControl, {
    label: "Game Layout",
    value: attributes.game_layout,
    onChange: game_layout => setAttributes({
      game_layout
    }),
    options: [{
      value: '',
      label: 'default'
    }, {
      value: 'slim',
      label: 'Slim'
    }, {
      value: 'modern',
      label: 'Modern'
    }, {
      value: 'classic',
      label: 'Classic'
    }]
  }))), (0,external_React_namespaceObject.createElement)("div", {
    ...blockProps
  }, (0,external_React_namespaceObject.createElement)((external_wp_serverSideRender_default()), {
    block: name,
    attributes: attributes
  })));
}
;// ./src/blocks/core/games/save.js
function games_save_save() {
  return null;
}
;// ./src/blocks/core/games/block.js
/**
 * WordPress dependencies
 */


/**
 * Internal dependencies
 */


(0,external_wp_blocks_namespaceObject.registerBlockType)('anwp-sl/games', {
  edit: games_edit_Edit,
  save: games_save_save
});
;// ./src/blocks/core/players-stats/edit.js






function players_stats_edit_Edit({
  attributes,
  setAttributes,
  name
}) {
  const blockProps = (0,external_wp_blockEditor_namespaceObject.useBlockProps)();
  const playerPositions = Object.keys(AnWP_SL_Blocks_Data.player_positions).map(positionSlug => {
    return {
      value: positionSlug,
      label: AnWP_SL_Blocks_Data.player_positions[positionSlug]
    };
  });
  const statOptions = Object.keys(AnWP_SL_Blocks_Data.game_countable_options).map(statId => {
    return {
      value: statId,
      label: AnWP_SL_Blocks_Data.game_countable_options[statId]
    };
  });

  // block preview
  if (attributes.preview && AnWP_SL_Blocks_Preview[name]) {
    return (0,external_React_namespaceObject.createElement)("div", {
      className: "anwp-sl-blocks-preview"
    }, (0,external_React_namespaceObject.createElement)("img", {
      src: AnWP_SL_Blocks_Preview[name],
      alt: "block preview"
    }));
  }
  return (0,external_React_namespaceObject.createElement)(external_wp_element_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)(external_wp_blockEditor_namespaceObject.InspectorControls, null, (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.PanelBody, {
    opened: true,
    initialOpen: true
  }, (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.SelectControl, {
    label: "Stats",
    value: attributes.stats_id,
    onChange: stats_id => setAttributes({
      stats_id
    }),
    options: [{
      value: '',
      label: '- select stat -'
    }, ...statOptions]
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.SelectControl, {
    label: "Player Position",
    value: attributes.position,
    onChange: position => setAttributes({
      position
    }),
    options: [{
      value: '',
      label: '- select position -'
    }, ...playerPositions]
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.SelectControl, {
    label: "Order",
    value: attributes.order,
    onChange: order => setAttributes({
      order
    }),
    options: [{
      value: '',
      label: 'Descending'
    }, {
      value: 'ASC',
      label: 'Ascending'
    }]
  }), (0,external_React_namespaceObject.createElement)(sl_selector, {
    label: "Tournament ID",
    value: attributes.tournament_id,
    onChange: val => setAttributes({
      tournament_id: val
    })
  }), (0,external_React_namespaceObject.createElement)(sl_selector, {
    label: "Stage ID",
    value: attributes.stage_id,
    onChange: val => setAttributes({
      stage_id: val
    }),
    slContext: "stage"
  }), (0,external_React_namespaceObject.createElement)(sl_selector, {
    label: "Season ID",
    value: attributes.season_id,
    onChange: val => setAttributes({
      season_id: val
    }),
    slContext: "season"
  }), (0,external_React_namespaceObject.createElement)(sl_selector, {
    label: "League ID",
    value: attributes.league_id,
    onChange: val => setAttributes({
      league_id: val
    }),
    slContext: "league"
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.TextControl, {
    label: "Group ID",
    value: attributes.group_id,
    onChange: val => setAttributes({
      group_id: val
    })
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.TextControl, {
    label: "Round ID",
    value: attributes.round_id,
    onChange: val => setAttributes({
      round_id: val
    })
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.TextControl, {
    label: "Venue ID",
    value: attributes.venue_id,
    onChange: val => setAttributes({
      venue_id: val
    })
  }), (0,external_React_namespaceObject.createElement)(sl_selector, {
    label: "Team ID",
    value: attributes.team_id,
    onChange: val => setAttributes({
      team_id: val
    }),
    slContext: "team"
  }), (0,external_React_namespaceObject.createElement)(sl_selector, {
    label: "Game ID",
    value: attributes.game_id,
    onChange: val => setAttributes({
      game_id: val
    }),
    slContext: "game"
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.TextControl, {
    label: "Game Day",
    value: attributes.game_day,
    onChange: val => setAttributes({
      game_day: val
    })
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.RangeControl, {
    initialPosition: 10,
    label: "Limit",
    value: attributes.limit ? Number(attributes.limit) : 1,
    min: 1,
    onChange: val => setAttributes({
      limit: Number(val)
    })
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.ToggleControl, {
    label: "Soft Limit",
    checked: attributes.soft_limit,
    onChange: val => setAttributes({
      soft_limit: val
    })
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.ToggleControl, {
    label: "Show Position",
    checked: attributes.show_position,
    onChange: val => setAttributes({
      show_position: val
    })
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.ToggleControl, {
    label: "Show Team",
    checked: attributes.show_team,
    onChange: val => setAttributes({
      show_team: val
    })
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.ToggleControl, {
    label: "Show Nationality",
    checked: attributes.show_nationality,
    onChange: val => setAttributes({
      show_nationality: val
    })
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.ToggleControl, {
    label: "Show Photo",
    checked: attributes.show_photo,
    onChange: val => setAttributes({
      show_photo: val
    })
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.ToggleControl, {
    label: "Show Games Played",
    checked: attributes.show_games_played,
    onChange: val => setAttributes({
      show_games_played: val
    })
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.ToggleControl, {
    label: "Link to Profile",
    checked: attributes.link_to_profile,
    onChange: val => setAttributes({
      link_to_profile: val
    })
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.ToggleControl, {
    label: "Show Full List in Modal",
    checked: attributes.show_full,
    onChange: val => setAttributes({
      show_full: val
    })
  }))), (0,external_React_namespaceObject.createElement)("div", {
    ...blockProps
  }, (0,external_React_namespaceObject.createElement)((external_wp_serverSideRender_default()), {
    block: name,
    attributes: attributes
  })));
}
;// ./src/blocks/core/players-stats/save.js
function players_stats_save_save() {
  return null;
}
;// ./src/blocks/core/players-stats/block.js
/**
 * WordPress dependencies
 */


/**
 * Internal dependencies
 */


(0,external_wp_blocks_namespaceObject.registerBlockType)('anwp-sl/players-stats', {
  edit: players_stats_edit_Edit,
  save: players_stats_save_save
});
;// ./src/blocks/core/roster/edit.js






function roster_edit_Edit({
  attributes,
  setAttributes,
  name
}) {
  const blockProps = (0,external_wp_blockEditor_namespaceObject.useBlockProps)();

  // block preview
  if (attributes.preview && AnWP_SL_Blocks_Preview[name]) {
    return (0,external_React_namespaceObject.createElement)("div", {
      className: "anwp-sl-blocks-preview"
    }, (0,external_React_namespaceObject.createElement)("img", {
      src: AnWP_SL_Blocks_Preview[name],
      alt: "block preview"
    }));
  }
  return (0,external_React_namespaceObject.createElement)(external_wp_element_namespaceObject.Fragment, null, (0,external_React_namespaceObject.createElement)(external_wp_blockEditor_namespaceObject.InspectorControls, null, (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.PanelBody, {
    opened: true,
    initialOpen: true
  }, (0,external_React_namespaceObject.createElement)(sl_selector, {
    label: "Team ID",
    value: attributes.team_id,
    onChange: val => setAttributes({
      team_id: val
    }),
    slContext: "team"
  }), (0,external_React_namespaceObject.createElement)(sl_selector, {
    label: "Season ID",
    value: attributes.season_id,
    onChange: val => setAttributes({
      season_id: val
    }),
    slContext: "season"
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.TextControl, {
    label: "Title",
    value: attributes.title,
    onChange: val => setAttributes({
      title: val
    })
  }), (0,external_React_namespaceObject.createElement)(external_wp_components_namespaceObject.SelectControl, {
    label: "Layout",
    value: attributes.layout,
    onChange: layout => setAttributes({
      layout
    }),
    options: [{
      value: '',
      label: 'Cards'
    }, {
      value: 'table',
      label: 'Table'
    }, {
      value: 'grid',
      label: 'Grid'
    }]
  }))), (0,external_React_namespaceObject.createElement)("div", {
    ...blockProps
  }, (0,external_React_namespaceObject.createElement)((external_wp_serverSideRender_default()), {
    block: name,
    attributes: attributes
  })));
}
;// ./src/blocks/core/roster/save.js
function roster_save_save() {
  return null;
}
;// ./src/blocks/core/roster/block.js
/**
 * WordPress dependencies
 */


/**
 * Internal dependencies
 */


(0,external_wp_blocks_namespaceObject.registerBlockType)('anwp-sl/roster', {
  edit: roster_edit_Edit,
  save: roster_save_save
});
;// ./src/blocks/blocks-core.js









/******/ })()
;