const adminView = (()=>{
const { resolveComponent: _resolveComponent, createVNode: _createVNode, createElementVNode: _createElementVNode, toDisplayString: _toDisplayString, createTextVNode: _createTextVNode, withCtx: _withCtx, renderList: _renderList, Fragment: _Fragment, openBlock: _openBlock, createElementBlock: _createElementBlock, createBlock: _createBlock, createCommentVNode: _createCommentVNode, resolveDirective: _resolveDirective, withDirectives: _withDirectives } = Vue

const _hoisted_1 = { class: "row q-col-gutter-md" }
const _hoisted_2 = { class: "col-12 col-md-7 q-gutter-y-md" }
const _hoisted_3 = { class: "row q-col-gutter-sm" }
const _hoisted_4 = { class: "col" }
const _hoisted_5 = { class: "col" }
const _hoisted_6 = ["textContent"]
const _hoisted_7 = { class: "row q-col-gutter-sm" }
const _hoisted_8 = { class: "col" }
const _hoisted_9 = { class: "col" }
const _hoisted_10 = { class: "row items-center no-wrap q-mb-md" }
const _hoisted_11 = { class: "col q-ml-lg" }
const _hoisted_12 = { class: "col-12 col-md-5 q-gutter-y-md" }
const _hoisted_13 = { class: "row q-mt-lg" }
const _hoisted_14 = { class: "col q-ml-lg" }
const _hoisted_15 = { key: 0 }
const _hoisted_16 = { key: 1 }
const _hoisted_17 = { class: "col q-ml-lg" }

return function render(_ctx, _cache) {
  const _component_q_select = _resolveComponent("q-select")
  const _component_q_btn = _resolveComponent("q-btn")
  const _component_q_form = _resolveComponent("q-form")
  const _component_q_input = _resolveComponent("q-input")
  const _component_q_card = _resolveComponent("q-card")
  const _component_q_th = _resolveComponent("q-th")
  const _component_q_tr = _resolveComponent("q-tr")
  const _component_q_td = _resolveComponent("q-td")
  const _component_q_table = _resolveComponent("q-table")
  const _component_q_card_section = _resolveComponent("q-card-section")
  const _component_lnbits_qrcode_lnurl = _resolveComponent("lnbits-qrcode-lnurl")
  const _component_q_separator = _resolveComponent("q-separator")
  const _component_q_expansion_item = _resolveComponent("q-expansion-item")
  const _component_q_item_section = _resolveComponent("q-item-section")
  const _component_q_item = _resolveComponent("q-item")
  const _component_q_item_label = _resolveComponent("q-item-label")
  const _component_q_list = _resolveComponent("q-list")
  const _component_q_dialog = _resolveComponent("q-dialog")
  const _directive_close_popup = _resolveDirective("close-popup")

  return (_openBlock(), _createElementBlock("div", _hoisted_1, [
    _createElementVNode("div", _hoisted_2, [
      _createVNode(_component_q_card, { class: "q-pa-lg q-pt-xl" }, {
        default: _withCtx(() => [
          _createVNode(_component_q_form, {
            onSubmit: $event => (_ctx.updateCurrentTrack(_ctx.nextCurrentTrack)),
            class: "q-gutter-md"
          }, {
            default: _withCtx(() => [
              _createElementVNode("div", _hoisted_3, [
                _createElementVNode("div", _hoisted_4, [
                  _createVNode(_component_q_select, {
                    dense: "",
                    filled: "",
                    modelValue: _ctx.nextCurrentTrack,
                    "onUpdate:modelValue": $event => ((_ctx.nextCurrentTrack) = $event),
                    "use-input": "",
                    "hide-selected": "",
                    "fill-input": "",
                    "input-debounce": "0",
                    options: _ctx.sortedTracks.map(track => track.id),
                    "option-value": "id",
                    "option-label": _ctx.getTrackLabel,
                    "options-dense": "",
                    label: "Current track"
                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "options", "option-label"])
                ]),
                _createElementVNode("div", _hoisted_5, [
                  _createVNode(_component_q_btn, {
                    unelevated: "",
                    color: "primary",
                    type: "submit"
                  }, {
                    default: _withCtx(() => [
                      _createElementVNode("span", {
                        textContent: _toDisplayString(_ctx.nextCurrentTrack === _ctx.livestream.livestream.current_track ? 'Stop' : 'Set')
                      }, null, 8 /* PROPS */, _hoisted_6),
                      _cache[0] || (_cache[0] = _createTextVNode(" current track ", -1 /* CACHED */))
                    ]),
                    _: 1 /* STABLE */
                  })
                ])
              ])
            ]),
            _: 1 /* STABLE */
          }, 8 /* PROPS */, ["onSubmit"]),
          _createVNode(_component_q_form, {
            onSubmit: _ctx.updateFeePct,
            class: "q-gutter-md"
          }, {
            default: _withCtx(() => [
              _createElementVNode("div", _hoisted_7, [
                _createElementVNode("div", _hoisted_8, [
                  _createVNode(_component_q_input, {
                    filled: "",
                    dense: "",
                    modelValue: _ctx.livestream.livestream.fee_pct,
                    "onUpdate:modelValue": $event => ((_ctx.livestream.livestream.fee_pct) = $event),
                    modelModifiers: { number: true },
                    type: "number",
                    label: "Revenue to keep (%)"
                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
                ]),
                _createElementVNode("div", _hoisted_9, [
                  _createVNode(_component_q_btn, {
                    unelevated: "",
                    color: "primary",
                    type: "submit"
                  }, {
                    default: _withCtx(() => [...(_cache[1] || (_cache[1] = [
                      _createTextVNode("Set percent rate", -1 /* CACHED */)
                    ]))]),
                    _: 1 /* STABLE */
                  })
                ])
              ])
            ]),
            _: 1 /* STABLE */
          }, 8 /* PROPS */, ["onSubmit"])
        ]),
        _: 1 /* STABLE */
      }),
      _createVNode(_component_q_card, null, {
        default: _withCtx(() => [
          _createVNode(_component_q_card_section, null, {
            default: _withCtx(() => [
              _createElementVNode("div", _hoisted_10, [
                _cache[3] || (_cache[3] = _createElementVNode("div", { class: "col" }, [
                  _createElementVNode("h5", { class: "text-subtitle1 q-my-none" }, "Tracks")
                ], -1 /* CACHED */)),
                _createElementVNode("div", _hoisted_11, [
                  _createVNode(_component_q_btn, {
                    unelevated: "",
                    color: "primary",
                    onClick: _ctx.openAddTrackDialog
                  }, {
                    default: _withCtx(() => [...(_cache[2] || (_cache[2] = [
                      _createTextVNode("Add new track", -1 /* CACHED */)
                    ]))]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["onClick"])
                ])
              ]),
              _createVNode(_component_q_table, {
                dense: "",
                flat: "",
                rows: _ctx.sortedTracks,
                "row-key": "id",
                "no-data-label": "No tracks added yet"
              }, {
                header: _withCtx((props) => [
                  _createVNode(_component_q_tr, { props: props }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_th, { "auto-width": "" }),
                      _createVNode(_component_q_th, { "auto-width": "" }, {
                        default: _withCtx(() => [...(_cache[4] || (_cache[4] = [
                          _createTextVNode("Name", -1 /* CACHED */)
                        ]))]),
                        _: 1 /* STABLE */
                      }),
                      _createVNode(_component_q_th, { "auto-width": "" }, {
                        default: _withCtx(() => [...(_cache[5] || (_cache[5] = [
                          _createTextVNode("Producer", -1 /* CACHED */)
                        ]))]),
                        _: 1 /* STABLE */
                      }),
                      _createVNode(_component_q_th, { "auto-width": "" }, {
                        default: _withCtx(() => [...(_cache[6] || (_cache[6] = [
                          _createTextVNode("Price", -1 /* CACHED */)
                        ]))]),
                        _: 1 /* STABLE */
                      }),
                      _createVNode(_component_q_th, { "auto-width": "" }, {
                        default: _withCtx(() => [...(_cache[7] || (_cache[7] = [
                          _createTextVNode("Download URL", -1 /* CACHED */)
                        ]))]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["props"])
                ]),
                body: _withCtx((props) => [
                  _createVNode(_component_q_tr, { props: props }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_td, { "auto-width": "" }, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_btn, {
                            unelevated: "",
                            dense: "",
                            size: "xs",
                            icon: _ctx.livestream.livestream.current_track !== props.row.id ? 'play_circle_outline' : 'play_arrow',
                            color: _ctx.livestream.livestream.current_track !== props.row.id ? (_ctx.$q.dark.isActive ? 'grey-7' : 'grey-5') : 'green',
                            onClick: $event => (_ctx.updateCurrentTrack(props.row.id))
                          }, null, 8 /* PROPS */, ["icon", "color", "onClick"]),
                          _createVNode(_component_q_btn, {
                            flat: "",
                            dense: "",
                            size: "xs",
                            onClick: $event => (_ctx.openUpdateDialog(props.row.id)),
                            icon: "edit",
                            color: "light-blue"
                          }, null, 8 /* PROPS */, ["onClick"]),
                          _createVNode(_component_q_btn, {
                            unelevated: "",
                            dense: "",
                            size: "xs",
                            icon: "delete",
                            color: "negative",
                            onClick: $event => (_ctx.deleteTrack(props.row.id))
                          }, null, 8 /* PROPS */, ["onClick"])
                        ]),
                        _: 2 /* DYNAMIC */
                      }, 1024 /* DYNAMIC_SLOTS */),
                      _createVNode(_component_q_td, {
                        "auto-width": "",
                        textContent: _toDisplayString(props.row.name)
                      }, null, 8 /* PROPS */, ["textContent"]),
                      _createVNode(_component_q_td, {
                        "auto-width": "",
                        textContent: _toDisplayString(_ctx.producersMap[props.row.producer].name)
                      }, null, 8 /* PROPS */, ["textContent"]),
                      _createVNode(_component_q_td, {
                        class: "text-right",
                        "auto-width": "",
                        textContent: _toDisplayString(Math.round(props.row.price_msat / 1000))
                      }, null, 8 /* PROPS */, ["textContent"]),
                      _createVNode(_component_q_td, {
                        class: "text-center",
                        "auto-width": "",
                        textContent: _toDisplayString(props.row.download_url)
                      }, null, 8 /* PROPS */, ["textContent"])
                    ]),
                    _: 2 /* DYNAMIC */
                  }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"])
                ]),
                _: 1 /* STABLE */
              }, 8 /* PROPS */, ["rows"])
            ]),
            _: 1 /* STABLE */
          })
        ]),
        _: 1 /* STABLE */
      }),
      _createVNode(_component_q_card, null, {
        default: _withCtx(() => [
          _createVNode(_component_q_card_section, null, {
            default: _withCtx(() => [
              _cache[11] || (_cache[11] = _createElementVNode("div", { class: "row items-center no-wrap q-mb-md" }, [
                _createElementVNode("div", { class: "col" }, [
                  _createElementVNode("h5", { class: "text-subtitle1 q-my-none" }, "Producers")
                ])
              ], -1 /* CACHED */)),
              _createVNode(_component_q_table, {
                dense: "",
                flat: "",
                rows: _ctx.livestream.producers,
                "row-key": "id",
                "no-data-label": "To include a producer, add a track"
              }, {
                header: _withCtx((props) => [
                  _createVNode(_component_q_tr, { props: props }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_th, { "auto-width": "" }, {
                        default: _withCtx(() => [...(_cache[8] || (_cache[8] = [
                          _createTextVNode("Name", -1 /* CACHED */)
                        ]))]),
                        _: 1 /* STABLE */
                      }),
                      _createVNode(_component_q_th, { "auto-width": "" }, {
                        default: _withCtx(() => [...(_cache[9] || (_cache[9] = [
                          _createTextVNode("Wallet", -1 /* CACHED */)
                        ]))]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["props"])
                ]),
                body: _withCtx((props) => [
                  _createVNode(_component_q_tr, { props: props }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_td, {
                        "auto-width": "",
                        textContent: _toDisplayString(props.row.name)
                      }, null, 8 /* PROPS */, ["textContent"]),
                      _createVNode(_component_q_td, {
                        class: "text-center",
                        "auto-width": ""
                      }, {
                        default: _withCtx(() => [...(_cache[10] || (_cache[10] = [
                          _createElementVNode("span", null, "Producer linked", -1 /* CACHED */)
                        ]))]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 2 /* DYNAMIC */
                  }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"])
                ]),
                _: 1 /* STABLE */
              }, 8 /* PROPS */, ["rows"])
            ]),
            _: 1 /* STABLE */
          })
        ]),
        _: 1 /* STABLE */
      }),
      _createVNode(_component_q_card, { class: "q-pa-sm col-5" }, {
        default: _withCtx(() => [
          _createVNode(_component_q_card_section, { class: "q-pa-none text-center" }, {
            default: _withCtx(() => [
              _createVNode(_component_q_form, { class: "q-gutter-md" }, {
                default: _withCtx(() => [
                  _createVNode(_component_q_select, {
                    filled: "",
                    dense: "",
                    options: _ctx.wallets,
                    modelValue: _ctx.selectedWallet,
                    "onUpdate:modelValue": [$event => ((_ctx.selectedWallet) = $event), _ctx.load],
                    label: "Using wallet:",
                    "option-label": "label"
                  }, null, 8 /* PROPS */, ["options", "modelValue", "onUpdate:modelValue"])
                ]),
                _: 1 /* STABLE */
              }),
              _createVNode(_component_lnbits_qrcode_lnurl, {
                title: "DJ Livestream",
                url: _ctx.activeLivestreamUrl
              }, null, 8 /* PROPS */, ["url"])
            ]),
            _: 1 /* STABLE */
          })
        ]),
        _: 1 /* STABLE */
      })
    ]),
    _createElementVNode("div", _hoisted_12, [
      _createVNode(_component_q_card, null, {
        default: _withCtx(() => [
          _createVNode(_component_q_card_section, null, {
            default: _withCtx(() => [...(_cache[12] || (_cache[12] = [
              _createElementVNode("h6", { class: "text-subtitle1 q-my-none" }, "Livestream extension", -1 /* CACHED */)
            ]))]),
            _: 1 /* STABLE */
          }),
          _createVNode(_component_q_card_section, { class: "q-pa-none" }, {
            default: _withCtx(() => [
              _createVNode(_component_q_separator),
              _createVNode(_component_q_list, null, {
                default: _withCtx(() => [
                  _createVNode(_component_q_expansion_item, {
                    group: "extras",
                    icon: "swap_vertical_circle",
                    label: "How to use",
                    "content-inset-level": 0.5
                  }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_card, null, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_card_section, null, {
                            default: _withCtx(() => [...(_cache[13] || (_cache[13] = [
                              _createElementVNode("p", null, "Ask the producer for a receiver code. Type their exact name and press Enter before pasting the code. Enable a capped background payment grant for this stream wallet.", -1 /* CACHED */)
                            ]))]),
                            _: 1 /* STABLE */
                          })
                        ]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 1 /* STABLE */
                  }),
                  _createVNode(_component_q_expansion_item, {
                    group: "extras",
                    icon: "swap_vertical_circle",
                    label: "API info",
                    "content-inset-level": 0.5
                  }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_card_section, null, {
                        default: _withCtx(() => [...(_cache[14] || (_cache[14] = [
                          _createTextVNode("Use the session API at /api/v1/ext/trackshop to manage streams and tracks. Listeners can scan a live or per-track LNURL.", -1 /* CACHED */)
                        ]))]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 1 /* STABLE */
                  }),
                  _createVNode(_component_q_expansion_item, {
                    icon: "account_balance_wallet",
                    label: "Producer setup"
                  }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_card_section, null, {
                        default: _withCtx(() => [
                          _cache[15] || (_cache[15] = _createTextVNode(" Select your receiving wallet below the producer list. Generate a code and share it with the DJ. ", -1 /* CACHED */)),
                          _createVNode(_component_q_input, {
                            modelValue: _ctx.artist,
                            "onUpdate:modelValue": $event => ((_ctx.artist) = $event),
                            label: "Producer name",
                            filled: "",
                            dense: "",
                            class: "q-mt-md"
                          }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
                          _createVNode(_component_q_btn, {
                            flat: "",
                            color: "primary",
                            label: "Create receiver",
                            onClick: _ctx.register
                          }, null, 8 /* PROPS */, ["onClick"]),
                          (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.receivers, (r) => {
                            return (_openBlock(), _createBlock(_component_q_item, {
                              key: r.id
                            }, {
                              default: _withCtx(() => [
                                _createVNode(_component_q_item_section, null, {
                                  default: _withCtx(() => [
                                    _createTextVNode(_toDisplayString(r.name), 1 /* TEXT */)
                                  ]),
                                  _: 2 /* DYNAMIC */
                                }, 1024 /* DYNAMIC_SLOTS */),
                                _createVNode(_component_q_item_section, { side: "" }, {
                                  default: _withCtx(() => [
                                    _createVNode(_component_q_btn, {
                                      flat: "",
                                      icon: "content_copy",
                                      onClick: $event => (_ctx.copy(r.id)),
                                      "aria-label": "Copy receiver code"
                                    }, null, 8 /* PROPS */, ["onClick"])
                                  ]),
                                  _: 2 /* DYNAMIC */
                                }, 1024 /* DYNAMIC_SLOTS */)
                              ]),
                              _: 2 /* DYNAMIC */
                            }, 1024 /* DYNAMIC_SLOTS */))
                          }), 128 /* KEYED_FRAGMENT */))
                        ]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 1 /* STABLE */
                  }),
                  _createVNode(_component_q_expansion_item, {
                    icon: "payments",
                    label: "Sales and payouts"
                  }, {
                    default: _withCtx(() => [
                      (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.sales, (r) => {
                        return (_openBlock(), _createBlock(_component_q_item, {
                          key: r.id
                        }, {
                          default: _withCtx(() => [
                            _createVNode(_component_q_item_section, null, {
                              default: _withCtx(() => [
                                _createTextVNode(_toDisplayString(r.title) + " · " + _toDisplayString(r.amount) + " sats · " + _toDisplayString(r.state) + " ", 1 /* TEXT */),
                                _createVNode(_component_q_item_label, { caption: "" }, {
                                  default: _withCtx(() => [
                                    _createTextVNode(_toDisplayString(r.producer) + " · " + _toDisplayString(r.producer_share) + " sats", 1 /* TEXT */)
                                  ]),
                                  _: 2 /* DYNAMIC */
                                }, 1024 /* DYNAMIC_SLOTS */)
                              ]),
                              _: 2 /* DYNAMIC */
                            }, 1024 /* DYNAMIC_SLOTS */),
                            (r.state!=='complete')
                              ? (_openBlock(), _createBlock(_component_q_item_section, {
                                  key: 0,
                                  side: ""
                                }, {
                                  default: _withCtx(() => [
                                    _createVNode(_component_q_btn, {
                                      flat: "",
                                      label: "Reconcile",
                                      onClick: $event => (_ctx.resume(r))
                                    }, null, 8 /* PROPS */, ["onClick"])
                                  ]),
                                  _: 2 /* DYNAMIC */
                                }, 1024 /* DYNAMIC_SLOTS */))
                              : _createCommentVNode("v-if", true)
                          ]),
                          _: 2 /* DYNAMIC */
                        }, 1024 /* DYNAMIC_SLOTS */))
                      }), 128 /* KEYED_FRAGMENT */))
                    ]),
                    _: 1 /* STABLE */
                  })
                ]),
                _: 1 /* STABLE */
              })
            ]),
            _: 1 /* STABLE */
          })
        ]),
        _: 1 /* STABLE */
      })
    ]),
    _createVNode(_component_q_dialog, {
      modelValue: _ctx.trackDialog.show,
      "onUpdate:modelValue": $event => ((_ctx.trackDialog.show) = $event)
    }, {
      default: _withCtx(() => [
        _createVNode(_component_q_card, { class: "q-pa-lg q-pt-xl lnbits__dialog-card" }, {
          default: _withCtx(() => [
            (_ctx.trackDialog.data.lnurl)
              ? (_openBlock(), _createBlock(_component_q_card_section, {
                  key: 0,
                  class: "q-pa-none text-center"
                }, {
                  default: _withCtx(() => [
                    _cache[16] || (_cache[16] = _createElementVNode("p", { class: "text-subtitle1 q-my-none" }, " Standalone QR Code for this track ", -1 /* CACHED */)),
                    _createVNode(_component_lnbits_qrcode_lnurl, {
                      title: "DJ Livestream",
                      url: _ctx.activeTrackUrl
                    }, null, 8 /* PROPS */, ["url"])
                  ]),
                  _: 1 /* STABLE */
                }))
              : _createCommentVNode("v-if", true),
            _createVNode(_component_q_card_section, null, {
              default: _withCtx(() => [
                _createVNode(_component_q_form, {
                  onSubmit: _ctx.addTrack,
                  class: "q-gutter-md"
                }, {
                  default: _withCtx(() => [
                    _createVNode(_component_q_select, {
                      filled: "",
                      dense: "",
                      modelValue: _ctx.trackDialog.data.producer,
                      "onUpdate:modelValue": $event => ((_ctx.trackDialog.data.producer) = $event),
                      "use-input": "",
                      "hide-selected": "",
                      "fill-input": "",
                      "option-label": "name",
                      "input-debounce": "0",
                      onNewValue: _ctx.producerAdded,
                      options: _ctx.livestream.producers,
                      "options-dense": "",
                      label: "Producer",
                      hint: "Select an existing producer or add a new one by name (press Enter to add)."
                    }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "onNewValue", "options"]),
                    (typeof _ctx.trackDialog.data.producer === 'string')
                      ? (_openBlock(), _createBlock(_component_q_input, {
                          key: 0,
                          filled: "",
                          dense: "",
                          modelValue: _ctx.trackDialog.data.receiver,
                          "onUpdate:modelValue": $event => ((_ctx.trackDialog.data.receiver) = $event),
                          modelModifiers: { trim: true },
                          label: "Producer receiver code",
                          type: "password"
                        }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]))
                      : _createCommentVNode("v-if", true),
                    _createVNode(_component_q_input, {
                      filled: "",
                      dense: "",
                      modelValue: _ctx.trackDialog.data.name,
                      "onUpdate:modelValue": $event => ((_ctx.trackDialog.data.name) = $event),
                      modelModifiers: { trim: true },
                      type: "text",
                      label: "Track name"
                    }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
                    _createVNode(_component_q_input, {
                      filled: "",
                      dense: "",
                      modelValue: _ctx.trackDialog.data.price_sat,
                      "onUpdate:modelValue": $event => ((_ctx.trackDialog.data.price_sat) = $event),
                      modelModifiers: { number: true },
                      type: "number",
                      min: "1",
                      label: "Track price (sat)",
                      hint: "This is the minimum price for buying the track download link. It does nothing for tracks without a download URL."
                    }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
                    _createVNode(_component_q_input, {
                      filled: "",
                      dense: "",
                      modelValue: _ctx.trackDialog.data.download_url,
                      "onUpdate:modelValue": $event => ((_ctx.trackDialog.data.download_url) = $event),
                      type: "text",
                      label: "Download URL"
                    }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
                    _createElementVNode("div", _hoisted_13, [
                      _createElementVNode("div", _hoisted_14, [
                        _createVNode(_component_q_btn, {
                          unelevated: "",
                          color: "primary",
                          disable: _ctx.disabledAddTrackButton(),
                          type: "submit"
                        }, {
                          default: _withCtx(() => [
                            (_ctx.trackDialog.data.id)
                              ? (_openBlock(), _createElementBlock("span", _hoisted_15, "Update track"))
                              : (_openBlock(), _createElementBlock("span", _hoisted_16, "Add track"))
                          ]),
                          _: 1 /* STABLE */
                        }, 8 /* PROPS */, ["disable"])
                      ]),
                      _createElementVNode("div", _hoisted_17, [
                        _withDirectives((_openBlock(), _createBlock(_component_q_btn, {
                          flat: "",
                          color: "grey",
                          class: "q-ml-auto"
                        }, {
                          default: _withCtx(() => [...(_cache[17] || (_cache[17] = [
                            _createTextVNode("Cancel", -1 /* CACHED */)
                          ]))]),
                          _: 1 /* STABLE */
                        })), [
                          [_directive_close_popup]
                        ])
                      ])
                    ])
                  ]),
                  _: 1 /* STABLE */
                }, 8 /* PROPS */, ["onSubmit"])
              ]),
              _: 1 /* STABLE */
            })
          ]),
          _: 1 /* STABLE */
        })
      ]),
      _: 1 /* STABLE */
    }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
  ]))
}
})()
const publicView = (()=>{
const { resolveComponent: _resolveComponent, openBlock: _openBlock, createBlock: _createBlock, createCommentVNode: _createCommentVNode, toDisplayString: _toDisplayString, createElementVNode: _createElementVNode, createVNode: _createVNode, Fragment: _Fragment, createElementBlock: _createElementBlock, withCtx: _withCtx } = Vue

const _hoisted_1 = { class: "row justify-center" }
const _hoisted_2 = { class: "q-mt-none" }

return function render(_ctx, _cache) {
  const _component_q_spinner = _resolveComponent("q-spinner")
  const _component_q_btn = _resolveComponent("q-btn")
  const _component_q_card = _resolveComponent("q-card")

  return (_openBlock(), _createElementBlock("div", _hoisted_1, [
    _createVNode(_component_q_card, { class: "col-12 col-sm-7 col-md-5 q-pa-lg" }, {
      default: _withCtx(() => [
        (_ctx.loading)
          ? (_openBlock(), _createBlock(_component_q_spinner, { key: 0 }))
          : (_ctx.receipt)
            ? (_openBlock(), _createElementBlock(_Fragment, { key: 1 }, [
                _createElementVNode("h5", _hoisted_2, _toDisplayString(_ctx.receipt.title), 1 /* TEXT */),
                _createVNode(_component_q_btn, {
                  color: "primary",
                  icon: "download",
                  label: "Open download",
                  onClick: _ctx.download
                }, null, 8 /* PROPS */, ["onClick"])
              ], 64 /* STABLE_FRAGMENT */))
            : (_openBlock(), _createElementBlock(_Fragment, { key: 2 }, [
                _cache[0] || (_cache[0] = _createElementVNode("p", null, "Payment has not been confirmed for this receipt.", -1 /* CACHED */)),
                _createVNode(_component_q_btn, {
                  outline: "",
                  color: "primary",
                  label: "Check payment",
                  onClick: _ctx.check
                }, null, 8 /* PROPS */, ["onClick"])
              ], 64 /* STABLE_FRAGMENT */))
      ]),
      _: 1 /* STABLE */
    })
  ]))
}
})()
const codeView = (()=>{
const { resolveComponent: _resolveComponent, createVNode: _createVNode, withCtx: _withCtx, createElementVNode: _createElementVNode, openBlock: _openBlock, createBlock: _createBlock, createCommentVNode: _createCommentVNode, createTextVNode: _createTextVNode, resolveDirective: _resolveDirective, withDirectives: _withDirectives, createElementBlock: _createElementBlock } = Vue

const _hoisted_1 = { class: "qrcode_lnurl__wrapper" }
const _hoisted_2 = { class: "qrcode__outer" }
const _hoisted_3 = { class: "qrcode__wrapper" }
const _hoisted_4 = { class: "qrcode__buttons row q-gutter-x-sm items-center justify-end no-wrap full-width" }
const _hoisted_5 = ["src"]

return function render(_ctx, _cache) {
  const _component_q_tab = _resolveComponent("q-tab")
  const _component_q_tabs = _resolveComponent("q-tabs")
  const _component_qrcode_vue = _resolveComponent("qrcode-vue")
  const _component_q_btn = _resolveComponent("q-btn")
  const _component_q_tooltip = _resolveComponent("q-tooltip")
  const _component_q_card = _resolveComponent("q-card")
  const _component_q_dialog = _resolveComponent("q-dialog")
  const _directive_close_popup = _resolveDirective("close-popup")

  return (_openBlock(), _createElementBlock("div", _hoisted_1, [
    _createVNode(_component_q_tabs, {
      modelValue: _ctx.tab,
      "onUpdate:modelValue": $event => ((_ctx.tab) = $event),
      dense: "",
      class: "text-grey",
      "active-color": "primary",
      "indicator-color": "primary",
      align: "justify",
      "inline-label": ""
    }, {
      default: _withCtx(() => [
        _createVNode(_component_q_tab, {
          name: "bech32",
          icon: "qr_code",
          label: "bech32"
        }),
        _createVNode(_component_q_tab, {
          name: "lud17",
          icon: "link",
          label: "url (lud17)"
        })
      ]),
      _: 1 /* STABLE */
    }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
    _createElementVNode("div", _hoisted_2, [
      _createElementVNode("div", _hoisted_3, [
        _createVNode(_component_qrcode_vue, {
          ref: "qr",
          "render-as": "svg",
          value: _ctx.payload,
          margin: 4,
          size: 450,
          level: "Q",
          class: "rounded-borders q-mb-sm code",
          onClick: $event => (_ctx.copy(_ctx.payload))
        }, null, 8 /* PROPS */, ["value", "onClick"]),
        _cache[0] || (_cache[0] = _createElementVNode("img", {
          class: "qrcode__image",
          src: "/ext-assets/trackshop/assets/qr-logo.png",
          alt: ""
        }, null, -1 /* CACHED */))
      ]),
      _createElementVNode("div", _hoisted_4, [
        (_ctx.nfc)
          ? (_openBlock(), _createBlock(_component_q_btn, {
              key: 0,
              flat: "",
              dense: "",
              class: "text-grey",
              icon: "nfc",
              "aria-label": "Write NFC tag",
              onClick: _ctx.writeTag
            }, null, 8 /* PROPS */, ["onClick"]))
          : _createCommentVNode("v-if", true),
        _createVNode(_component_q_btn, {
          flat: "",
          dense: "",
          class: "text-grey",
          icon: "print",
          "aria-label": "Print",
          onClick: $event => (_ctx.print(_ctx.payload,_ctx.title))
        }, {
          default: _withCtx(() => [
            _createVNode(_component_q_tooltip, null, {
              default: _withCtx(() => [...(_cache[1] || (_cache[1] = [
                _createTextVNode("Print", -1 /* CACHED */)
              ]))]),
              _: 1 /* STABLE */
            })
          ]),
          _: 1 /* STABLE */
        }, 8 /* PROPS */, ["onClick"]),
        _createVNode(_component_q_btn, {
          flat: "",
          dense: "",
          class: "text-grey",
          icon: "download",
          "aria-label": "Save SVG",
          onClick: _ctx.saveImage
        }, {
          default: _withCtx(() => [
            _createVNode(_component_q_tooltip, null, {
              default: _withCtx(() => [...(_cache[2] || (_cache[2] = [
                _createTextVNode("Save SVG", -1 /* CACHED */)
              ]))]),
              _: 1 /* STABLE */
            })
          ]),
          _: 1 /* STABLE */
        }, 8 /* PROPS */, ["onClick"]),
        _createVNode(_component_q_btn, {
          flat: "",
          dense: "",
          class: "text-grey",
          icon: "content_copy",
          "aria-label": "Copy",
          onClick: $event => (_ctx.copy(_ctx.payload))
        }, {
          default: _withCtx(() => [
            _createVNode(_component_q_tooltip, null, {
              default: _withCtx(() => [...(_cache[3] || (_cache[3] = [
                _createTextVNode("Copy", -1 /* CACHED */)
              ]))]),
              _: 1 /* STABLE */
            })
          ]),
          _: 1 /* STABLE */
        }, 8 /* PROPS */, ["onClick"])
      ])
    ]),
    _createVNode(_component_q_dialog, {
      modelValue: _ctx.preview,
      "onUpdate:modelValue": $event => ((_ctx.preview) = $event)
    }, {
      default: _withCtx(() => [
        _createVNode(_component_q_card, { class: "q-pa-md" }, {
          default: _withCtx(() => [
            _cache[5] || (_cache[5] = _createElementVNode("p", null, "Right-click or long-press the QR code to save the SVG image.", -1 /* CACHED */)),
            _createElementVNode("img", {
              class: "code",
              src: _ctx.image,
              alt: "LNURL QR code"
            }, null, 8 /* PROPS */, _hoisted_5),
            _withDirectives((_openBlock(), _createBlock(_component_q_btn, {
              flat: "",
              color: "primary"
            }, {
              default: _withCtx(() => [...(_cache[4] || (_cache[4] = [
                _createTextVNode("Close", -1 /* CACHED */)
              ]))]),
              _: 1 /* STABLE */
            })), [
              [_directive_close_popup]
            ])
          ]),
          _: 1 /* STABLE */
        })
      ]),
      _: 1 /* STABLE */
    }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
  ]))
}
})()
// Adapted from Satsdice, copyright 2023 LNbits. Components are precompiled.
const {request, call, followTheme} = window.trackshopBridge
const base = new URL(location.href).origin
const lnurl = id => base + '/api/v1/ext/trackshop/lnurl/' + id
const notify = message => Quasar.Notify.create({type: 'positive', message})
const error = e =>
  Quasar.Notify.create({
    type: 'negative',
    message: e.message || 'Request failed.'
  })

const print = async (qr, title) => {
  const holder = document.createElement('div')
  const image = document.createElement('img')
  try {
    Vue.render(
      Vue.h(QrcodeVue.QrcodeCanvas, {value: qr, size: 384, margin: 4, level: 'M'}),
      holder
    )
    await Vue.nextTick()
    image.src = holder.querySelector('canvas').toDataURL('image/png')
  } finally {
    Vue.render(null, holder)
  }
  image.width = image.height = 192
  image.alt = 'LNURL QR code'
  const heading = document.createElement('h1')
  heading.style.cssText = 'font-size:12pt;font-weight:normal;margin:0'
  heading.textContent = title
  const label = document.createElement('div')
  label.style.cssText =
    'width:56mm;margin:0 auto;padding:3mm 0;text-align:center;font-family:sans-serif;overflow-wrap:anywhere;break-inside:avoid'
  label.append(heading, image)
  return request({action: 'ui.print_document', html: label.outerHTML})
}
async function copy(value) {
  try {
    await Quasar.copyToClipboard(value)
    notify('Copied to clipboard!')
  } catch {
    Quasar.Dialog.create({
      title: 'Copy this value',
      prompt: {model: value, type: 'textarea', readonly: true}
    })
  }
}

// BIP-173 with the LNURL human-readable prefix and no address-length restriction.
function encode(url) {
  const values = []
  let acc = 0,
    bits = 0
  for (const byte of new TextEncoder().encode(url)) {
    acc = (acc << 8) | byte
    bits += 8
    while (bits >= 5) {
      bits -= 5
      values.push((acc >>> bits) & 31)
    }
  }
  if (bits) values.push((acc << (5 - bits)) & 31)
  const hrp = [...'lnurl'].map(c => c.charCodeAt(0))
  const generators = [
    0x3b6a57b2, 0x26508e6d, 0x1ea119fa, 0x3d4233dd, 0x2a1462b3
  ]
  let check = 1
  for (const v of [
    ...hrp.map(n => n >>> 5),
    0,
    ...hrp.map(n => n & 31),
    ...values,
    0,
    0,
    0,
    0,
    0,
    0
  ]) {
    const top = check >>> 25
    check = ((check & 0x1ffffff) << 5) ^ v
    for (let i = 0; i < 5; i++) if ((top >>> i) & 1) check ^= generators[i]
  }
  check ^= 1
  for (let i = 5; i >= 0; i--) values.push((check >>> (5 * i)) & 31)
  return (
    'LIGHTNING:LNURL1' +
    values.map(n => 'QPZRY9X8GF2TVDW0S3JN54KHCE6MUA7L'[n]).join('')
  )
}
const code = {
  render: codeView,
  props: {
    url: String,
    title: String,
    prefix: {type: String, default: 'lnurlp'}
  },
  emits: ['change'],
  data: () => ({
    tab: 'bech32',
    preview: false,
    image: '',
    nfc: 'NDEFReader' in window
  }),
  computed: {
    payload() {
      return this.tab === 'bech32'
        ? encode(this.url)
        : this.url.replace(/^https?:/, this.prefix + ':')
    }
  },
  watch: {
    payload: {
      immediate: true,
      handler(value) {
        this.$emit('change', value)
      }
    }
  },
  methods: {
    copy,
    print,
    async writeTag() {
      notify('Tap an NFC tag to write this LNURL.')
      await new NDEFReader().write({
        records: [{recordType: 'url', data: this.payload, lang: 'en'}]
      })
      notify('NFC tag written.')
    },
    saveImage() {
      const node = this.$refs.qr.$el.cloneNode(true)
      node.removeAttribute('class')
      this.image =
        'data:image/svg+xml;charset=utf-8,' +
        encodeURIComponent(new XMLSerializer().serializeToString(node))
      this.preview = true
    }
  }
}
const admin = {
 render:adminView,
 data:()=>({
  selectedWallet:null,wallets:[],livestream:{livestream:{},producers:[],tracks:[]},
  nextCurrentTrack:null,trackDialog:{show:false,data:{}},activeLivestreamUrl:'',activeTrackUrl:'',
  artist:'',receivers:[],sales:[],timer:null
 }),
 computed:{
  sortedTracks(){return [...this.livestream.tracks].sort((a,b)=>a.name.localeCompare(b.name))},
  producersMap(){return Object.fromEntries(this.livestream.producers.map(p=>[p.id,p]))},
  stream(){return '/streams/'+this.livestream.livestream.id}
 },
 async mounted(){
  this.wallets=await call('/wallets')
  this.selectedWallet=this.wallets[0]
  this.receivers=await call('/receivers')
  if(this.selectedWallet)await this.load()
  this.timer=setInterval(()=>this.history(true).catch(error),6000)
 },
 beforeUnmount(){clearInterval(this.timer)},
 methods:{
  copy,
  producerAdded(name,done){if(name.trim())done(name.trim(),'add-unique')},
  async register(){
    await call('/receivers','POST',{name:this.artist,wallet:this.selectedWallet.value})
    this.receivers=await call('/receivers')
    this.artist='';notify('Receiver created')
  },
  async history(announce=false){
   if(!this.livestream.livestream.id)return
   const rows=await call(this.stream+'/sales')
   if(announce)for(const r of rows.filter(r=>!this.sales.some(s=>s.id===r.id))){
     Quasar.Notify.create({message:'Someone paid '+r.amount+' sat for '+r.title,caption:r.comment})
   }
   this.sales=rows
  },
  async resume(r){await call('/sales/'+r.id+'/resume','POST',{});await this.history()},
  async load(){
   const data=await call('/streams','POST',{wallet:this.selectedWallet.value,origin:base})
   this.livestream=data
   this.nextCurrentTrack=data.livestream.current_track
   this.activeLivestreamUrl=lnurl(data.livestream.id)
   await this.history()
  },
  getTrackLabel(id){
    const t=this.sortedTracks.find(t=>t.id===id)
    return t?t.name+', '+this.producersMap[t.producer].name:''
  },
  async updateCurrentTrack(track){
    const id=track===this.livestream.livestream.current_track?'':track
    await call(this.stream+'/current','PUT',{track_id:id||''})
    await this.load();notify('Current track updated')
  },
  async updateFeePct(){
    await call(this.stream+'/fee','PUT',{fee_pct:this.livestream.livestream.fee_pct})
    await this.load();notify('Revenue percentage updated')
  },
  openAddTrackDialog(){this.trackDialog={show:true,data:{}}},
  openUpdateDialog(id){
    const t=this.sortedTracks.find(t=>t.id===id)
    this.activeTrackUrl=lnurl('t/'+id)
    this.trackDialog={show:true,data:{...t,price_sat:t.price_msat/1000,producer:this.producersMap[t.producer],lnurl:true}}
  },
  disabledAddTrackButton(){
    const t=this.trackDialog.data
    return !t.name||!t.producer||(typeof t.producer==='string'&&!t.receiver)
  },
  async addTrack(){
    const t=this.trackDialog.data
    const params={name:t.name,price_msat:(t.price_sat||0)*1000,download_url:t.download_url||''}
    if(typeof t.producer==='string'){params.producer_name=t.producer;params.receiver=t.receiver}
    else params.producer_id=t.producer.id
    await call(t.id?'/tracks/'+t.id:this.stream+'/tracks',t.id?'PUT':'POST',params)
    this.trackDialog={show:false,data:{}}
    await this.load();notify('Track saved')
  },
  deleteTrack(id){
   this.$q.dialog({message:'Delete this track?',cancel:true}).onOk(async()=>{
    try{await call('/tracks/'+id,'DELETE');await this.load();notify('Track deleted')}catch(e){error(e)}
   })
  }
 }
}
const guest=params=>({
 render:publicView,
 data:()=>({loading:true,receipt:null}),
 mounted(){this.check()},
 methods:{
  async check(){
   this.loading=true
   try{this.receipt=await call('/download/'+params.sale_id,'POST',{proof:params.proof})}
   catch{this.receipt=null}
   finally{this.loading=false}
  },
  download(){return request({action:'navigation.open_new_tab',url:this.receipt.url})}
 }
})
async function start(){
 const context=await request({action:'context'})
 const app=Vue.createApp(context.public?guest(context.routeParams):admin)
 app.use(Quasar,{plugins:{Notify:Quasar.Notify,Dialog:Quasar.Dialog}})
 app.component('qrcode-vue',QrcodeVue.default)
 app.component('lnbits-qrcode-lnurl',code)
 app.config.errorHandler=error
 await followTheme()
 app.mount('#trackshop')
}
start().catch(e=>{document.querySelector('#trackshop').textContent=e.message})
