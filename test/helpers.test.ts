import { round_half_up, toCIdentifier } from '../lib/helpers';

test('round_half_up should round -0.5 to -1', () => {
    expect(round_half_up(-0.5)).toEqual(-1);
})

test('round_half_up should round -1.5 to -2', () => {
    expect(round_half_up(-1.5)).toEqual(-2);
})

test('toCIdentifier replaces characters invalid in C identifiers', () => {
    expect(toCIdentifier('logo-wp')).toEqual('logo_wp');
    expect(toCIdentifier('my image.v2')).toEqual('my_image_v2');
    expect(toCIdentifier('already_valid_1')).toEqual('already_valid_1');
    expect(toCIdentifier('123-logo')).toEqual('_123_logo');
    expect(toCIdentifier('')).toEqual('image');
})