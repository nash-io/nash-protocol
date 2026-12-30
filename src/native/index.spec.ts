const loadOn = (platform: string, arch: string): boolean => {
  const realArch = process.arch
  Object.defineProperty(process, 'arch', { value: arch })
  let usingWasm = false
  jest.isolateModules(() => {
    jest.doMock('os', () => ({ platform: () => platform }))
    jest.doMock('mpc-wallet-wasm', () => ({}))
    require('./index')
    usingWasm = require('./forceWasm').getUsingWasm()
  })
  Object.defineProperty(process, 'arch', { value: realArch })
  return usingWasm
}

test.each([['win32', 'x64'], ['cygwin', 'x64'], ['linux', 'arm64'], ['linux', 'arm'], ['freebsd', 'x64']])(
  '%s %s uses WASM: no native binary with per-key Paillier randomness',
  (platform, arch) => {
    expect(loadOn(platform, arch)).toBe(true)
  }
)
