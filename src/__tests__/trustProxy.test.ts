import { trustProxyHops } from '../utils/trustProxy';

describe('trustProxyHops', () => {
  it('ausente ou vazio vale 0', () => {
    expect(trustProxyHops({})).toBe(0);
    expect(trustProxyHops({ TRUST_PROXY: ' ' })).toBe(0);
  });

  it('inteiro vira o número de saltos', () => {
    expect(trustProxyHops({ TRUST_PROXY: '1' })).toBe(1);
    expect(trustProxyHops({ TRUST_PROXY: '0' })).toBe(0);
  });

  it.each(['abc', 'true', '-1', '1.5'])('"%s" derruba a subida', (v) => {
    expect(() => trustProxyHops({ TRUST_PROXY: v })).toThrow('TRUST_PROXY');
  });
});
