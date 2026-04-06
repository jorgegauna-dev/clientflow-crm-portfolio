'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/Button'
import { Table } from '@/components/ui/Table'
import { Badge } from '@/components/ui/Badge'
import { Plus, Search, Filter, MoreVertical } from 'lucide-react'
import { Client } from '@/types'

export default function ClientsPage() {
  const [clients, setClients] = useState<Client[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    // Mock fetch
    setTimeout(() => {
      setClients([
        { id: '1', name: 'John Doe', email: 'john@example.com', company: 'Tech Corp', status: 'active', phone: '123-456-7890', created_at: '2024-01-01', user_id: 'u1' },
        { id: '2', name: 'Jane Smith', email: 'jane@design.co', company: 'Design Co', status: 'lead', phone: '098-765-4321', created_at: '2024-02-15', user_id: 'u1' },
        { id: '3', name: 'Robert Brown', email: 'robert@builders.io', company: 'Builders Inc', status: 'inactive', phone: '555-0199', created_at: '2023-11-20', user_id: 'u1' },
      ])
      setLoading(false)
    }, 800)
  }, [])

  const filteredClients = clients.filter(c =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.company.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Clients</h1>
          <p className="text-gray-500">Manage your customer relationships</p>
        </div>
        <Button className="flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Add Client
        </Button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-4 border-b border-gray-100 flex flex-col sm:flex-row gap-4 justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search clients..."
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" className="flex items-center gap-2">
              <Filter className="w-4 h-4" />
              Filters
            </Button>
          </div>
        </div>

        <Table
          loading={loading}
          headers={['Name', 'Company', 'Status', 'Email', 'Joined', '']}
          rows={filteredClients.map(client => [
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold">
                {client.name.charAt(0)}
              </div>
              <span className="font-medium">{client.name}</span>
            </div>,
            client.company,
            <Badge variant={client.status === 'active' ? 'success' : client.status === 'lead' ? 'warning' : 'neutral'}>
              {client.status}
            </Badge>,
            client.email,
            new Date(client.created_at).toLocaleDateString(),
            <button className="p-1 hover:bg-gray-100 rounded">
              <MoreVertical className="w-4 h-4 text-gray-400" />
            </button>
          ])}
        />
      </div>
    </div>
  )
}
