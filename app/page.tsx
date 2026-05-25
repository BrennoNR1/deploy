'use client'

import { useMemo, useState } from 'react'

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip
} from 'recharts'

interface Devolucao {
  os: string
  codigo: string
  produto: string
  motivo: string
  contrato: string
  lote: string
  validade: string
  status: string
  prioridade: string
  data: string
}

export default function SistemaDevolucaoLogistica() {

  const [pagina, setPagina] =
    useState('devolucoes')

  const [
    sidebarMinimizada,
    setSidebarMinimizada
  ] = useState(false)

  const [devolucoes, setDevolucoes] =
    useState<Devolucao[]>([
      {
        os: '001',
        codigo: '789456',
        produto: 'Dipirona',
        motivo: 'Avaria',
        contrato: 'AFIP',
        lote: 'LT2026',
        validade: '2026-12-10',
        status: 'Pendente',
        prioridade: 'Alta',
        data: '2026-05-20'
      }
    ])

  const [codigo, setCodigo] = useState('')
  const [produto, setProduto] = useState('')
  const [motivo, setMotivo] = useState('')
  const [contrato, setContrato] =
    useState('AFIP')

  const [lote, setLote] = useState('')
  const [validade, setValidade] = useState('')
  const [prioridade, setPrioridade] =
    useState('Média')

  const [filtro, setFiltro] = useState('')

  const [mostrarAlertas, setMostrarAlertas] =
    useState(true)

  const [
    mostrarNovaDevolucao,
    setMostrarNovaDevolucao
  ] = useState(true)

  const [
    mostrarControle,
    setMostrarControle
  ] = useState(true)

  function adicionarDevolucao() {

    if (
      !codigo ||
      !produto ||
      !motivo ||
      !lote ||
      !validade
    ) {
      alert('Preencha todos os campos')
      return
    }

    const nova: Devolucao = {
      os: String(
        devolucoes.length + 1
      ).padStart(3, '0'),

      codigo,
      produto,
      motivo,
      contrato,
      lote,
      validade,
      status: 'Pendente',
      prioridade,
      data: new Date()
        .toISOString()
        .split('T')[0]
    }

    setDevolucoes([nova, ...devolucoes])

    setCodigo('')
    setProduto('')
    setMotivo('')
    setContrato('AFIP')
    setLote('')
    setValidade('')
    setPrioridade('Média')
  }

  function alterarStatus(index: number) {

    const lista = [...devolucoes]

    lista[index].status =
      lista[index].status === 'Concluído'
        ? 'Pendente'
        : 'Concluído'

    setDevolucoes(lista)
  }

  function excluirDevolucao(index: number) {

    const confirmar = confirm(
      'Deseja excluir essa devolução?'
    )

    if (!confirmar) return

    const lista = devolucoes.filter(
      (_, i) => i !== index
    )

    setDevolucoes(lista)
  }

  function validadeCritica(validade: string) {

    const hoje = new Date()

    const dataValidade =
      new Date(validade)

    const diferenca =
      dataValidade.getTime() -
      hoje.getTime()

    const dias =
      diferenca / (1000 * 60 * 60 * 24)

    return dias <= 30
  }

  const devolucoesFiltradas =
    useMemo(() => {

      return devolucoes.filter((item) => {

        const termo =
          filtro.toLowerCase()

        return (
          item.os
            .toLowerCase()
            .includes(termo) ||

          item.codigo
            .toLowerCase()
            .includes(termo) ||

          item.produto
            .toLowerCase()
            .includes(termo) ||

          item.contrato
            .toLowerCase()
            .includes(termo) ||

          item.lote
            .toLowerCase()
            .includes(termo)
        )
      })

    }, [filtro, devolucoes])

  const pendentes =
    devolucoes.filter(
      item =>
        item.status === 'Pendente'
    ).length

  const concluidas =
    devolucoes.filter(
      item =>
        item.status === 'Concluído'
    ).length

  const prioridadeAlta =
    devolucoes.filter(
      item =>
        item.prioridade === 'Alta' &&
        item.status !== 'Concluído'
    ).length

  const grafico = [
    {
      nome: 'Pendentes',
      quantidade: pendentes
    },
    {
      nome: 'Concluídas',
      quantidade: concluidas
    }
  ]

  return (

    <div className="flex min-h-screen bg-gray-100">

      {/* SIDEBAR */}

      <div
        className={`${
          sidebarMinimizada
            ? 'w-20'
            : 'w-64'
        } bg-black text-white p-4 flex flex-col gap-4 transition-all duration-300`}
      >

        <div className="flex items-center justify-between mb-6">

          {!sidebarMinimizada && (

            <h1 className="text-3xl font-bold">
              Full Time
            </h1>

          )}

          <button
            onClick={() =>
              setSidebarMinimizada(
                !sidebarMinimizada
              )
            }
            className="bg-zinc-800 hover:bg-zinc-700 p-2 rounded-xl"
          >
            {sidebarMinimizada
              ? '➡️'
              : '⬅️'}
          </button>

        </div>

        <button
          onClick={() =>
            setPagina('dashboard')
          }
          className={`p-4 rounded-2xl text-left transition ${
            pagina === 'dashboard'
              ? 'bg-white text-black'
              : 'bg-zinc-900 hover:bg-zinc-800'
          }`}
        >
          {sidebarMinimizada
            ? '📊'
            : '📊 Dashboard'}
        </button>

        <button
          onClick={() =>
            setPagina('devolucoes')
          }
          className={`p-4 rounded-2xl text-left transition ${
            pagina === 'devolucoes'
              ? 'bg-white text-black'
              : 'bg-zinc-900 hover:bg-zinc-800'
          }`}
        >
          {sidebarMinimizada
            ? '📦'
            : '📦 Devoluções'}
        </button>

      </div>

      {/* CONTEÚDO */}

      <div className="flex-1 p-8">

        {/* DASHBOARD */}

        {pagina === 'dashboard' && (

          <div className="space-y-6">

            <h1 className="text-4xl font-bold text-black">
              Dashboard
            </h1>

            {/* KPIS */}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

              <div className="bg-white p-6 rounded-3xl shadow">

                <p className="text-gray-700">
                  Pendentes
                </p>

                <h2 className="text-4xl font-bold text-green-600 mt-2">
                  {pendentes}
                </h2>

              </div>

              <div className="bg-white p-6 rounded-3xl shadow">

                <p className="text-gray-700">
                  Concluídas
                </p>

                <h2 className="text-4xl font-bold text-gray-700 mt-2">
                  {concluidas}
                </h2>

              </div>

              <div className="bg-white p-6 rounded-3xl shadow">

                <p className="text-gray-700">
                  Prioridade Alta
                </p>

                <h2 className="text-4xl font-bold text-red-600 mt-2">
                  {prioridadeAlta}
                </h2>

              </div>

            </div>

            {/* GRÁFICO */}

            <div className="bg-white rounded-3xl shadow p-6">

              <h2 className="text-2xl font-bold text-black mb-6">
                Status das Devoluções
              </h2>

              <div className="w-full h-96">

                <ResponsiveContainer>

                  <BarChart data={grafico}>

                    <XAxis dataKey="nome" />

                    <YAxis />

                    <Tooltip />

                    <Bar
                      dataKey="quantidade"
                      radius={[10, 10, 0, 0]}
                    />

                  </BarChart>

                </ResponsiveContainer>

              </div>

            </div>

          </div>

        )}

        {/* DEVOLUÇÕES */}

        {pagina === 'devolucoes' && (

          <div className="space-y-6">

            <h1 className="text-4xl font-bold text-black">
              Controle de Devoluções
            </h1>

            {/* ALERTAS */}

            <div className="bg-white rounded-3xl shadow p-6">

              <div className="flex items-center justify-between mb-4">

                <div className="flex items-center gap-3">

                  <h2 className="text-2xl font-bold text-black">
                    Alertas Operacionais
                  </h2>

                  <span className="bg-red-600 text-white px-4 py-2 rounded-full text-sm">

                    {
                      devolucoes.filter(
                        item =>
                          item.status !== 'Concluído'
                      ).length
                    } alertas

                  </span>

                </div>

                <button
                  onClick={() =>
                    setMostrarAlertas(
                      !mostrarAlertas
                    )
                  }
                  className="bg-black text-white px-4 py-2 rounded-xl"
                >
                  {
                    mostrarAlertas
                      ? 'Minimizar'
                      : 'Expandir'
                  }
                </button>

              </div>

              {mostrarAlertas && (

                <div className="space-y-3">

                  {devolucoes
                    .filter(
                      item =>
                        item.status !==
                        'Concluído'
                    )
                    .map((item, index) => (

                    <div
                      key={index}
                      className="border border-gray-300 rounded-2xl p-4"
                    >

                      <div className="flex items-center justify-between">

                        <div>

                          <h3 className="font-bold text-black">
                            {item.produto}
                          </h3>

                          <p className="text-sm text-gray-700">

                            Código:
                            {' '}
                            {item.codigo}

                          </p>

                        </div>

                        <span className="text-sm text-gray-700">
                          OS {item.os}
                        </span>

                      </div>

                      <div className="mt-2 space-y-1">

                        <div className="text-green-700 font-semibold">
                          🟢 Devolução pendente
                        </div>

                        {item.prioridade === 'Alta' && (

                          <div className="text-orange-600 font-semibold">
                            🟠 Prioridade alta
                          </div>

                        )}

                        {validadeCritica(
                          item.validade
                        ) && (

                          <div className="text-red-600 font-semibold">
                            🔴 Validade próxima
                          </div>

                        )}

                      </div>

                    </div>

                  ))}

                </div>

              )}

            </div>

            {/* NOVA DEVOLUÇÃO */}

            <div className="bg-white rounded-3xl shadow p-6">

              <div className="flex items-center justify-between mb-6">

                <h2 className="text-2xl font-bold text-black">
                  Nova Devolução
                </h2>

                <button
                  onClick={() =>
                    setMostrarNovaDevolucao(
                      !mostrarNovaDevolucao
                    )
                  }
                  className="bg-black text-white px-4 py-2 rounded-xl"
                >
                  {
                    mostrarNovaDevolucao
                      ? 'Minimizar'
                      : 'Expandir'
                  }
                </button>

              </div>

              {mostrarNovaDevolucao && (

                <div className="space-y-4">

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                    <input
                      type="text"
                      placeholder="Código do Produto"
                      value={codigo}
                      onChange={(e) =>
                        setCodigo(
                          e.target.value
                        )
                      }
                      className="border border-gray-300 p-3 rounded-xl text-black"
                    />

                    <input
                      type="text"
                      placeholder="Produto"
                      value={produto}
                      onChange={(e) =>
                        setProduto(
                          e.target.value
                        )
                      }
                      className="border border-gray-300 p-3 rounded-xl text-black"
                    />

                    <input
                      type="text"
                      placeholder="Motivo"
                      value={motivo}
                      onChange={(e) =>
                        setMotivo(
                          e.target.value
                        )
                      }
                      className="border border-gray-300 p-3 rounded-xl text-black"
                    />

                    <select
                      value={contrato}
                      onChange={(e) =>
                        setContrato(
                          e.target.value
                        )
                      }
                      className="border border-gray-300 p-3 rounded-xl text-black"
                    >
                      <option>AFIP</option>
                      <option>Norte</option>
                      <option>Guarulhos</option>
                    </select>

                    <input
                      type="text"
                      placeholder="Lote"
                      value={lote}
                      onChange={(e) =>
                        setLote(
                          e.target.value
                        )
                      }
                      className="border border-gray-300 p-3 rounded-xl text-black"
                    />

                    <input
                      type="date"
                      value={validade}
                      onChange={(e) =>
                        setValidade(
                          e.target.value
                        )
                      }
                      className="border border-gray-300 p-3 rounded-xl text-black"
                    />

                  </div>

                  <select
                    value={prioridade}
                    onChange={(e) =>
                      setPrioridade(
                        e.target.value
                      )
                    }
                    className="w-full border border-gray-300 p-3 rounded-xl text-black"
                  >
                    <option>Baixa</option>
                    <option>Média</option>
                    <option>Alta</option>
                  </select>

                  <button
                    onClick={
                      adicionarDevolucao
                    }
                    className="bg-black text-white px-6 py-3 rounded-2xl"
                  >
                    Adicionar Devolução
                  </button>

                </div>

              )}

            </div>

            {/* CONTROLE */}

            <div className="bg-white rounded-3xl shadow p-6">

              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">

                <div className="flex items-center gap-4">

                  <h2 className="text-2xl font-bold text-black">
                    Controle de Devoluções
                  </h2>

                  <button
                    onClick={() =>
                      setMostrarControle(
                        !mostrarControle
                      )
                    }
                    className="bg-black text-white px-4 py-2 rounded-xl"
                  >
                    {
                      mostrarControle
                        ? 'Minimizar'
                        : 'Expandir'
                    }
                  </button>

                </div>

                <input
                  type="text"
                  placeholder="Buscar por OS, código ou produto..."
                  value={filtro}
                  onChange={(e) =>
                    setFiltro(
                      e.target.value
                    )
                  }
                  className="border border-gray-300 p-3 rounded-xl w-full md:w-96 text-black"
                />

              </div>

              {mostrarControle && (

                <div className="overflow-x-auto">

                  <table className="w-full min-w-[1400px]">

                    <thead>

                      <tr className="border-b border-gray-300">

                        <th className="text-left p-4 text-black">
                          Status
                        </th>

                        <th className="text-left p-4 text-black">
                          OS
                        </th>

                        <th className="text-left p-4 text-black">
                          Código
                        </th>

                        <th className="text-left p-4 min-w-[240px] text-black">
                          Produto
                        </th>

                        <th className="text-left p-4 min-w-[170px] text-black">
                          Motivo
                        </th>

                        <th className="text-left p-4 text-black">
                          Contrato
                        </th>

                        <th className="text-left p-4 text-black">
                          Lote
                        </th>

                        <th className="text-left p-4 text-black">
                          Validade
                        </th>

                        <th className="text-left p-4 text-black">
                          Prioridade
                        </th>

                        <th className="text-left p-4 text-black">
                          Data
                        </th>

                        <th className="text-left p-4 text-black">
                          Ações
                        </th>

                      </tr>

                    </thead>

                    <tbody>

                      {devolucoesFiltradas.map(
                        (
                          item,
                          index
                        ) => (

                        <tr
                          key={index}
                          className="border-b border-gray-200 hover:bg-gray-50"
                        >

                          <td className="p-4 text-black">

                            <div className="flex items-center gap-2">

                              <div
                                className={`w-4 h-4 rounded-full ${
                                  item.status ===
                                  'Concluído'
                                    ? 'bg-gray-400'
                                    : 'bg-green-500'
                                }`}
                              />

                              {item.status}

                            </div>

                          </td>

                          <td className="p-4 text-black">
                            {item.os}
                          </td>

                          <td className="p-4 text-black">
                            {item.codigo}
                          </td>

                          <td className="p-4 min-w-[240px] text-black">
                            {item.produto}
                          </td>

                          <td className="p-4 min-w-[170px] text-black">
                            {item.motivo}
                          </td>

                          <td className="p-4 text-black">
                            {item.contrato}
                          </td>

                          <td className="p-4 text-black">
                            {item.lote}
                          </td>

                          <td className="p-4 text-black">
                            {item.validade}
                          </td>

                          <td className="p-4 text-black">
                            {item.prioridade}
                          </td>

                          <td className="p-4 text-black">
                            {item.data}
                          </td>

                          <td className="p-4">

                            <div className="flex gap-2">

                              <button
                                onClick={() =>
                                  alterarStatus(
                                    index
                                  )
                                }
                                className="bg-black text-white px-4 py-2 rounded-xl"
                              >
                                Alterar
                              </button>

                              <button
                                onClick={() =>
                                  excluirDevolucao(
                                    index
                                  )
                                }
                                className="bg-red-600 text-white px-4 py-2 rounded-xl"
                              >
                                Excluir
                              </button>

                            </div>

                          </td>

                        </tr>

                      ))}

                    </tbody>

                  </table>

                </div>

              )}

            </div>

          </div>

        )}

      </div>

    </div>
  )
}