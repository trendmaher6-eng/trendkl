(window.webpackJsonp = window.webpackJsonp || []).push([
    [121], {
        1057: function(t, e, r) {
            t.exports = {}
        },
        1122: function(t, e, r) {
            "use strict";
            r(1057)
        },
        1161: function(t, e, r) {
            "use strict";
            r.r(e);
            var n = r(311),
                o = r(277),
                c = r(3),
                l = r(866),
                d = r(877),
                f = r(865),
                h = r(903),
                m = r(275),
                v = r(236),
                y = r(876),
                w = r(863),
                O = (r(14), r(12), r(16), r(17), r(10), r(4), r(11), r(8)),
                _ = r(1),
                j = (r(23), r(9)),
                P = r(0),
                B = {
                    registerLang: {
                        ar: "انشاء حساب جديد ",
                        en: "Registry",
                        tr: "Hesap oluştur"
                    },
                    loginLang: {
                        ar: "تسجيل الدخول",
                        en: "Login",
                        tr: "kayıt olmak"
                    },
                    or: {
                        ar: "او",
                        en: "OR",
                        tr: "veya"
                    },
                    username: {
                        ar: "اسم المستخدم أو البريد الالكتروني",
                        en: "Username",
                        tr: "Kullanıcı adı"
                    },
                    password: {
                        ar: "كلمة السر",
                        en: "Password",
                        tr: "şifre"
                    },
                    forgetPass: {
                        ar: "نسيت كلمة السر؟",
                        en: "Forgot Password?",
                        tr: "Forgot Password?"
                    },
                    logInByGoogle: {
                        ar: "بواسطة حساب Google",
                        en: "Login By Google",
                        tr: "Login By Google"
                    }
                };

            function $(t, e) {
                var r = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(t);
                    e && (n = n.filter((function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable
                    }))), r.push.apply(r, n)
                }
                return r
            }

            function k(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var r = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? $(Object(r), !0).forEach((function(e) {
                        Object(_.a)(t, e, r[e])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : $(Object(r)).forEach((function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(r, e))
                    }))
                }
                return t
            }
            var x = {
                    name: "LoginPage",
                    layout: "auth",
                    middleware: "guest",
                    data: function() {
                        return k(k({}, B), {}, {
                            accountIcon: P.a,
                            eyeOffIcon: P.ab,
                            eyeIcon: P.Z,
                            mdiGoogle: P.gb,
                            eye: !1,
                            login: {
                                username: null,
                                password: null
                            },
                            shPass: !1
                        })
                    },
                    computed: k({}, Object(j.b)(["config"])),
                    methods: {
                        loginGoogle: function() {
                            var t = this;
                            return Object(O.a)(regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, t.$auth.loginWith("social");
                                        case 2:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))()
                        },
                        loginApp: function() {
                            var t = this;
                            return Object(O.a)(regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return t.$ziad.loading({
                                                status: !0
                                            }), e.prev = 1, e.next = 4, t.$auth.loginWith("local", {
                                                data: t.login
                                            });
                                        case 4:
                                            return t.$router.push("/"), e.next = 7, t.$ziad.timeout(1e3);
                                        case 7:
                                            t.$ziad.alert({
                                                status: !0,
                                                msg: "مرحبا بعودتك"
                                            }), e.next = 13;
                                            break;
                                        case 10:
                                            e.prev = 10, e.t0 = e.catch(1), t.$ziad.alert({
                                                status: !0,
                                                msg: "خطأ في اسم المستخدم او كلمة السر",
                                                color: "error"
                                            });
                                        case 13:
                                            return e.prev = 13, t.$ziad.loading({
                                                status: !1
                                            }), e.finish(13);
                                        case 16:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, null, [
                                    [1, 10, 13, 16]
                                ])
                            })))()
                        }
                    }
                },
                E = (r(1122), r(6)),
                component = Object(E.a)(x, (function() {
                    var t = this,
                        e = t._self._c;
                    return e(y.a, {
                        staticClass: "fh",
                        attrs: {
                            justify: "center",
                            align: "center"
                        }
                    }, [e(d.a, {
                        attrs: {
                            md: "6",
                            sm: "8",
                            cols: "12"
                        }
                    }, [e(o.a, {
                        staticClass: "secondary",
                        attrs: {
                            rounded: "lg",
                            elevation: "0"
                        }
                    }, [e(c.d, {
                        staticClass: "justify-center"
                    }, [t.config ? e(v.a, {
                        staticClass: "mb-12",
                        attrs: {
                            src: t.$config.BASE_URL + t.config.logo,
                            "max-width": "100"
                        }
                    }) : t._e()], 1), t._v(" "), e(c.c, [e(h.a, {
                        on: {
                            submit: function(e) {
                                return e.preventDefault(), t.loginApp.apply(null, arguments)
                            }
                        }
                    }, [e(w.a, {
                        attrs: {
                            label: t.username[t.lang],
                            name: "username",
                            filled: "",
                            "single-line": "",
                            autofocus: "",
                            "append-icon": t.accountIcon,
                            rounded: ""
                        },
                        model: {
                            value: t.login.username,
                            callback: function(e) {
                                t.$set(t.login, "username", e)
                            },
                            expression: "login.username"
                        }
                    }), t._v(" "), e(w.a, {
                        attrs: {
                            type: t.eye ? "text" : "password",
                            name: "password",
                            filled: "",
                            "single-line": "",
                            label: t.password[t.lang],
                            rounded: "",
                            "append-icon": t.eye ? t.eyeIcon : t.eyeOffIcon
                        },
                        on: {
                            "click:append": function(e) {
                                t.eye = !t.eye
                            }
                        },
                        model: {
                            value: t.login.password,
                            callback: function(e) {
                                t.$set(t.login, "password", e)
                            },
                            expression: "login.password"
                        }
                    }), t._v(" "), e(n.a, {
                        staticClass: "bgerror mb-5 py-6",
                        attrs: {
                            block: "",
                            rounded: "",
                            type: "submit"
                        }
                    }, [t._v("\n            " + t._s(t.loginLang[t.lang]) + "\n          ")])], 1), t._v(" "), e("nuxt-link", {
                        attrs: {
                            to: "/auth/password/email"
                        }
                    }, [t._v("\n          " + t._s(t.forgetPass[t.lang]) + "\n        ")]), t._v(" "), e(f.a), t._v(" "), e(y.a, {
                        attrs: {
                            justify: "center"
                        }
                    }, [e(l.a, {
                        attrs: {
                            small: ""
                        }
                    }, [t._v("\n            " + t._s(t.or[t.lang]) + "\n          ")])], 1), t._v(" "), e(n.a, {
                        staticClass: "my-5",
                        attrs: {
                            block: "",
                            color: "primary",
                            text: "",
                            rounded: "",
                            to: "/auth/register",
                            nuxt: ""
                        }
                    }, [t._v("\n          " + t._s(t.registerLang[t.lang]) + "\n        ")]), t._v(" "), e(f.a), t._v(" "), e(y.a, {
                        attrs: {
                            justify: "center"
                        }
                    }, [e(l.a, {
                        attrs: {
                            small: ""
                        }
                    }, [t._v("\n            " + t._s(t.or[t.lang]) + "\n          ")])], 1), t._v(" "), e(n.a, {
                        staticClass: "my-5",
                        attrs: {
                            block: "",
                            color: "white",
                            light: "",
                            rounded: ""
                        },
                        on: {
                            click: t.loginGoogle
                        }
                    }, [t._v("\n          " + t._s(t.logInByGoogle[t.lang]) + " "), e(m.a, {
                        staticClass: "mr-8",
                        attrs: {
                            color: "red"
                        },
                        domProps: {
                            textContent: t._s(t.mdiGoogle)
                        }
                    })], 1)], 1)], 1)], 1)], 1)
                }), [], !1, null, "6a4736d9", null);
            e.default = component.exports
        },
        903: function(t, e, r) {
            "use strict";
            var n = r(1),
                o = (r(14), r(12), r(133), r(43), r(16), r(17), r(10), r(4), r(312), r(57), r(11), r(55), r(20)),
                c = r(116),
                l = r(135),
                d = r(2);

            function f(t, e) {
                var r = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(t);
                    e && (n = n.filter((function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable
                    }))), r.push.apply(r, n)
                }
                return r
            }

            function h(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var r = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? f(Object(r), !0).forEach((function(e) {
                        Object(n.a)(t, e, r[e])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : f(Object(r)).forEach((function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(r, e))
                    }))
                }
                return t
            }
            e.a = Object(o.a)(c.a, Object(l.b)("form")).extend({
                name: "v-form",
                provide: function() {
                    return {
                        form: this
                    }
                },
                inheritAttrs: !1,
                props: {
                    disabled: Boolean,
                    lazyValidation: Boolean,
                    readonly: Boolean,
                    value: Boolean
                },
                data: function() {
                    return {
                        inputs: [],
                        watchers: [],
                        errorBag: {}
                    }
                },
                watch: {
                    errorBag: {
                        handler: function(t) {
                            var e = Object.values(t).includes(!0);
                            this.$emit("input", !e)
                        },
                        deep: !0,
                        immediate: !0
                    }
                },
                methods: {
                    watchInput: function(input) {
                        var t = this,
                            e = function(input) {
                                return input.$watch("hasError", (function(e) {
                                    t.$set(t.errorBag, input._uid, e)
                                }), {
                                    immediate: !0
                                })
                            },
                            r = {
                                _uid: input._uid,
                                valid: function() {},
                                shouldValidate: function() {}
                            };
                        return this.lazyValidation ? r.shouldValidate = input.$watch("shouldValidate", (function(n) {
                            n && (t.errorBag.hasOwnProperty(input._uid) || (r.valid = e(input)))
                        })) : r.valid = e(input), r
                    },
                    validate: function() {
                        return 0 === this.inputs.filter((function(input) {
                            return !input.validate(!0)
                        })).length
                    },
                    reset: function() {
                        this.inputs.forEach((function(input) {
                            return input.reset()
                        })), this.resetErrorBag()
                    },
                    resetErrorBag: function() {
                        var t = this;
                        this.lazyValidation && setTimeout((function() {
                            t.errorBag = {}
                        }), 0)
                    },
                    resetValidation: function() {
                        this.inputs.forEach((function(input) {
                            return input.resetValidation()
                        })), this.resetErrorBag()
                    },
                    register: function(input) {
                        this.inputs.push(input), this.watchers.push(this.watchInput(input))
                    },
                    unregister: function(input) {
                        var t = this.inputs.find((function(i) {
                            return i._uid === input._uid
                        }));
                        if (t) {
                            var e = this.watchers.find((function(i) {
                                return i._uid === t._uid
                            }));
                            e && (e.valid(), e.shouldValidate()), this.watchers = this.watchers.filter((function(i) {
                                return i._uid !== t._uid
                            })), this.inputs = this.inputs.filter((function(i) {
                                return i._uid !== t._uid
                            })), this.$delete(this.errorBag, t._uid)
                        }
                    }
                },
                render: function(t) {
                    var e = this;
                    return t("form", {
                        staticClass: "v-form",
                        attrs: h({
                            novalidate: !0
                        }, this.attrs$),
                        on: {
                            submit: function(t) {
                                return e.$emit("submit", t)
                            }
                        }
                    }, Object(d.o)(this))
                }
            })
        }
    }
]);