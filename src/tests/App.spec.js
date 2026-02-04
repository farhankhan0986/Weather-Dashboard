import { mount } from "@vue/test-utils"
import { describe, it, expect } from "vitest"
import App from "../App.vue"

describe("App.vue", () => {
  it("shows loading text when loading is true", async () => {
    const wrapper = mount(App)

    wrapper.vm.loading = true
    await wrapper.vm.$nextTick()

    expect(wrapper.text()).toContain("Loading")
  })
})
