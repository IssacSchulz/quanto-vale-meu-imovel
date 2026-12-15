import test from 'node:test';import assert from 'node:assert/strict';import {avaliar} from '../src/avaliacao.js';
test('faixa contém estimativa',()=>{const r=avaliar({area:42,precoM2Bairro:16000,quartos:1,vagas:1,mobiliado:true});assert.ok(r.faixaBaixa<r.estimativa&&r.estimativa<r.faixaAlta)});
test('reformado vale mais',()=>{assert.ok(avaliar({area:80,precoM2Bairro:10000,reformado:true}).estimativa>avaliar({area:80,precoM2Bairro:10000}).estimativa)});
