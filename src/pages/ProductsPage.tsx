import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion } from 'motion/react';
import { useData } from '../context/DataContext';
import { useToast } from '../context/ToastContext';
import { Modal } from '../components/common/Modal';
import { EmptyState } from '../components/common/EmptyState';
import { MotionCard } from '../components/common/MotionCard';
import { ImageUploadInput } from '../components/common/ImageUploadInput';
import { Package, Plus, Edit3, Trash2, Search, Hash, Wand2, Loader2, UploadCloud } from '../components/icons';
import api from '../lib/api-client';
import type { Product } from '../types';

interface PublishStatus {
  hasWebsite: boolean;
  siteUrl: string;
  configured: boolean;
  lastPublishedAt: string | null;
  hasUnpublishedChanges: boolean;
}

export const ProductsPage: React.FC = () => {
  const { products, addProduct, updateResource, deleteResource } = useData();
  const { addToast } = useToast();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [viewingProduct, setViewingProduct] = useState<Product | null>(null);
  const [search, setSearch] = useState('');
  const [deleting, setDeleting] = useState<string | null>(null);
  const uploadedKeyRef = useRef<string | null>(null);

  // Publish gate. Saves only touch Supabase; the live site rebuilds when this
  // button is pressed, so a session of edits costs one deploy.
  const [publishStatus, setPublishStatus] = useState<PublishStatus | null>(null);
  const [publishing, setPublishing] = useState(false);

  const refreshPublishStatus = useCallback(async () => {
    try {
      const result = await api.getPublishStatus();
      if (result.success && result.data) setPublishStatus(result.data);
    } catch {
      // Status is cosmetic; never block the page on it.
    }
  }, []);

  useEffect(() => {
    refreshPublishStatus();
  }, [refreshPublishStatus]);

  const handlePublish = async () => {
    if (publishing) return;
    setPublishing(true);
    try {
      const result = await api.publishSite();
      if (result.success) {
        const skipped = result.data?.skipped;
        addToast({
          title: skipped ? 'Build already running' : 'Publishing',
          message: skipped
            ? 'A build started moments ago. Your changes will appear shortly.'
            : 'Your site is rebuilding. Changes appear in about a minute.',
          type: 'success',
        });
        await refreshPublishStatus();
      } else {
        addToast({
          title: 'Publish failed',
          message: result.error || 'Could not start the build.',
          type: 'error',
        });
      }
    } finally {
      setPublishing(false);
    }
  };

  // Form State
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [sku, setSku] = useState('');
  const [price, setPrice] = useState('');
  const [costPrice, setCostPrice] = useState('');
  const [stock, setStock] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [displayOnWebsite, setDisplayOnWebsite] = useState(false);
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');
  const [whatsIncluded, setWhatsIncluded] = useState('');
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiStyle, setAiStyle] = useState('Clean studio product photography');
  const [aiBackground, setAiBackground] = useState('White background');
  const [aiAspectRatio, setAiAspectRatio] = useState('1:1');
  const [aiPreview, setAiPreview] = useState<{ imageData: string; approvalToken: string } | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase()) ||
      p.sku.toLowerCase().includes(search.toLowerCase())
  );

  const generateSku = (productName: string): string => {
    const clean = productName
      .replace(/[^a-zA-Z0-9\s-]/g, '')
      .trim()
      .toUpperCase()
      .replace(/\s+/g, '-')
      .slice(0, 12);
    const suffix = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `${clean}-${suffix}`;
  };

  // Only ever used for new products. An existing product's slug is its live URL,
  // so editing a name must not touch it.
  const slugify = (value: string): string =>
    value
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');

  const includeLines = (value: string): string[] =>
    value.split('\n').map((line) => line.trim()).filter(Boolean);

  const resetForm = () => {
    setName('');
    setCategory('');
    setSku('');
    setPrice('');
    setCostPrice('');
    setStock('');
    setImageUrl('');
    setDisplayOnWebsite(false);
    setSlug('');
    setDescription('');
    setWhatsIncluded('');
  };

  const closeModal = () => {
    // Clean up unsaved uploaded image from R2
    if (uploadedKeyRef.current) {
      api.deleteUploadedImage(uploadedKeyRef.current).catch(() => {});
      uploadedKeyRef.current = null;
    }
    setIsModalOpen(false);
    setEditingProduct(null);
    resetForm();
  };

  const openAddModal = () => {
    setEditingProduct(null);
    resetForm();
    setIsModalOpen(true);
  };

  const openAiModal = () => {
    setAiPrompt(name ? `${name}. ` : '');
    setAiPreview(null);
    setAiError('');
    setIsAiOpen(true);
  };

  const closeAiModal = () => {
    if (aiLoading) return;
    setIsAiOpen(false);
    setAiPreview(null);
    setAiError('');
  };

  const generateProductImage = async () => {
    if (!aiPrompt.trim() || aiLoading) return;
    setAiLoading(true);
    setAiError('');
    try {
      const result = await api.generateProductImage({
        prompt: aiPrompt.trim(),
        productName: name.trim() || undefined,
        style: aiStyle,
        background: aiBackground,
        aspectRatio: aiAspectRatio,
      });
      if (!result.success || !result.data) throw new Error(result.error || 'The image could not be generated.');
      setAiPreview({ imageData: result.data.imageData, approvalToken: result.data.approvalToken });
    } catch (err: any) {
      setAiError(err?.message || 'The image could not be generated. Please try again.');
    } finally {
      setAiLoading(false);
    }
  };

  const useGeneratedImage = async () => {
    if (!aiPreview || aiLoading) return;
    setAiLoading(true);
    setAiError('');
    try {
      const result = await api.saveProductImage(aiPreview);
      if (!result.success || !result.data?.url) throw new Error(result.error || 'The image could not be saved.');
      setImageUrl(result.data.url);
      uploadedKeyRef.current = result.data.key;
      setIsAiOpen(false);
      setAiPreview(null);
    } catch (err: any) {
      setAiError(err?.message || 'The image could not be saved. Please try again.');
    } finally {
      setAiLoading(false);
    }
  };

  const openEditModal = (product: Product) => {
    setEditingProduct(product);
    setName(product.name);
    setCategory(product.category);
    setSku(product.sku);
    setPrice(String(product.price));
    setCostPrice(String(product.costPrice ?? ''));
    setStock(String(product.stock));
    setImageUrl(product.imageUrl || '');
    setDisplayOnWebsite(product.displayOnWebsite || false);
    setSlug(product.slug || '');
    setDescription(product.description || '');
    setWhatsIncluded((product.whatsIncluded || []).join('\n'));
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !category) return;

    if (editingProduct) {
      const success = await updateResource('products', editingProduct.id, {
        name,
        category,
        sku,
        price: parseFloat(price) || 0,
        costPrice: parseFloat(costPrice) || 0,
        stock: parseInt(stock, 10) || 0,
        imageUrl: imageUrl || undefined,
        displayOnWebsite,
        slug: slug.trim() || null,
        description: description.trim(),
        whatsIncluded: includeLines(whatsIncluded),
      } as Partial<Product>);
      if (success) {
        addToast({ title: 'Product Updated', message: `"${name}" has been updated.`, type: 'success' });
        uploadedKeyRef.current = null;
        refreshPublishStatus();
        closeModal();
      } else {
        addToast({ title: 'Update Failed', message: 'Could not update the product.', type: 'error' });
      }
    } else {
      const newSku = sku || generateSku(name);
      const result = await addProduct({
        name,
        sku: newSku,
        category,
        price: parseFloat(price) || 0,
        costPrice: parseFloat(costPrice) || 0,
        stock: parseInt(stock, 10) || 0,
        imageUrl: imageUrl || undefined,
        displayOnWebsite,
        slug: slug.trim() || slugify(name),
        description: description.trim(),
        whatsIncluded: includeLines(whatsIncluded),
      });
      if (result) {
        addToast({ title: 'Product Added', message: `"${name}" is now in your catalog.`, type: 'success' });
        uploadedKeyRef.current = null;
        refreshPublishStatus();
        closeModal();
      } else {
        addToast({ title: 'Failed to Add Product', message: 'Could not save the product.', type: 'error' });
      }
    }
  };

  const handleDelete = async (id: string, productName: string) => {
    if (deleting === id) return;
    setDeleting(id);
    const success = await deleteResource('products', id);
    if (success) {
      addToast({ title: 'Product Deleted', message: `"${productName}" has been removed.`, type: 'success' });
      refreshPublishStatus();
    } else {
      addToast({ title: 'Delete Failed', message: 'Could not delete the product.', type: 'error' });
    }
    setDeleting(null);
  };

  const getStockLabel = (stock: number) => {
    if (stock <= 0) return { label: 'Out of Stock', class: 'bg-rose-50 text-rose-600 dark:bg-rose-950/50 dark:text-rose-400' };
    if (stock <= 10) return { label: `${stock} left`, class: 'bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400' };
    return { label: `${stock} in stock`, class: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400' };
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
            Products Catalog
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Manage retail products, stock levels, and pricing.
          </p>
          {publishStatus?.hasWebsite && (
            <p className="text-[11px] mt-1 text-slate-400 dark:text-slate-500">
              {!publishStatus.configured
                ? 'Publishing is not connected for this site yet.'
                : publishStatus.hasUnpublishedChanges
                  ? 'Unpublished changes — your live site updates after you publish.'
                  : publishStatus.lastPublishedAt
                    ? `Live site last published ${new Date(publishStatus.lastPublishedAt).toLocaleString()}`
                    : 'Not published yet'}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {publishStatus?.hasWebsite && (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handlePublish}
              disabled={publishing || !publishStatus.configured}
              title={
                publishStatus.configured
                  ? 'Build the site once with every pending change'
                  : 'No deploy hook is configured for this account.'
              }
              className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold shadow-md cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                publishStatus.hasUnpublishedChanges && publishStatus.configured
                  ? 'text-white bg-emerald-600 hover:bg-emerald-500 shadow-emerald-500/20'
                  : 'text-slate-700 dark:text-slate-200 glass-subtle'
              }`}
            >
              {publishing ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <UploadCloud className="w-4 h-4" />
              )}
              <span>
                {publishing
                  ? 'Publishing…'
                  : publishStatus.hasUnpublishedChanges
                    ? 'Publish changes'
                    : 'Published'}
              </span>
            </motion.button>
          )}

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={openAddModal}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-brand-700 hover:bg-brand-600 shadow-md shadow-brand-500/20 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Product</span>
          </motion.button>
        </div>
      </div>

      <div className="relative max-w-sm">
        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name, category, or SKU..."
          className="w-full pl-9 pr-4 py-2 glass-subtle rounded-xl text-xs sm:text-sm text-slate-900 dark:text-slate-100 focus:outline-hidden focus:border-brand-500 transition-colors"
        />
      </div>

      {filteredProducts.length === 0 ? (
        <div className="glass-panel rounded-2xl p-6">
          <EmptyState
            icon={Package}
            title={search ? 'No products found' : 'No products yet'}
            description={
              search
                ? `No products matching "${search}"`
                : 'Add your first retail product to start tracking inventory and sales.'
            }
            actionLabel="Add Product"
            onAction={openAddModal}
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredProducts.map((p, index) => {
            const stockInfo = getStockLabel(p.stock);
            return (
              <MotionCard
                key={p.id}
                delay={index * 0.05}
                onClick={() => setViewingProduct(p)}
                role="button"
                tabIndex={0}
                aria-label={`View details for ${p.name}`}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setViewingProduct(p); } }}
                className="p-5 flex flex-col justify-between group cursor-pointer focus:outline-hidden focus-visible:ring-2 focus-visible:ring-brand-500"
              >
                <div>
                  {p.imageUrl && (
                    <div className="relative h-36 rounded-xl overflow-hidden mb-3 bg-slate-100 dark:bg-slate-800 border border-slate-100 dark:border-slate-800">
                      <img
                        src={p.imageUrl}
                        alt={p.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  )}

                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400">
                      {p.category}
                    </span>
                    <span className="text-[10px] text-slate-400 flex items-center gap-1">
                      <Hash className="w-3 h-3" />
                      {p.sku}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-1">
                    {p.name}
                  </h3>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-200/50 dark:border-white/5 flex items-center justify-between">
                  <span className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
                    R{p.price.toLocaleString()}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${stockInfo.class}`}>
                      {stockInfo.label}
                    </span>
                    <div className="flex gap-1 max-md:gap-2">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={(e) => { e.stopPropagation(); openEditModal(p); }}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-brand-600 hover:bg-brand-50 dark:hover:bg-brand-950/50 transition-colors cursor-pointer max-md:inline-flex max-md:h-10 max-md:w-10 max-md:items-center max-md:justify-center max-md:shrink-0 max-md:rounded-xl max-md:bg-brand-50 max-md:text-brand-700 dark:max-md:bg-brand-950/60 dark:max-md:text-brand-300"
                        title="Edit product"
                        aria-label={`Edit ${p.name}`}
                      >
                        <Edit3 className="w-3.5 h-3.5 max-md:h-5 max-md:w-5" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={(e) => { e.stopPropagation(); handleDelete(p.id, p.name); }}
                        disabled={deleting === p.id}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition-colors cursor-pointer disabled:opacity-50 max-md:inline-flex max-md:h-10 max-md:w-10 max-md:items-center max-md:justify-center max-md:shrink-0 max-md:rounded-xl max-md:bg-rose-50 max-md:text-rose-700 dark:max-md:bg-rose-950/60 dark:max-md:text-rose-300"
                        title="Delete product"
                        aria-label={`Delete ${p.name}`}
                      >
                        <Trash2 className="w-3.5 h-3.5 max-md:h-5 max-md:w-5" />
                      </motion.button>
                    </div>
                  </div>
                </div>
              </MotionCard>
            );
          })}
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={editingProduct ? 'Edit Product' : 'Add Product'}
        subtitle={editingProduct ? `Update ${editingProduct.name}` : 'Add a new retail product to your catalog'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Product Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Premium Hair Oil"
              className="w-full px-3.5 py-2 rounded-xl glass-subtle text-xs sm:text-sm text-slate-900 dark:text-slate-100"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Category
            </label>
            <input
              type="text"
              required
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="e.g. Haircare"
              className="w-full px-3.5 py-2 rounded-xl glass-subtle text-xs sm:text-sm text-slate-900 dark:text-slate-100"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              SKU
            </label>
            <input
              type="text"
              value={sku}
              onChange={(e) => setSku(e.target.value)}
              placeholder={editingProduct ? undefined : 'Auto-generated if left empty'}
              className="w-full px-3.5 py-2 rounded-xl glass-subtle text-xs sm:text-sm text-slate-900 dark:text-slate-100 font-mono"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Website URL slug
            </label>
            <div className="flex items-center gap-1 rounded-xl glass-subtle px-3.5 py-2">
              <span className="text-[11px] text-slate-400 shrink-0">/product/</span>
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder={editingProduct ? undefined : 'generated from the name'}
                className="flex-1 min-w-0 bg-transparent text-xs sm:text-sm text-slate-900 dark:text-slate-100 font-mono focus:outline-hidden"
              />
            </div>
            <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1">
              This is the page's address in Google. Leave it alone on a live product, or the old link stops working.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Price (ZAR)
              </label>
              <input
                type="number"
                step="0.01"
                required
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="380"
                className="w-full px-3.5 py-2 rounded-xl glass-subtle text-xs sm:text-sm text-slate-900 dark:text-slate-100"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Unit Cost (ZAR)
              </label>
              <input
                type="number"
                step="0.01"
                value={costPrice}
                onChange={(e) => setCostPrice(e.target.value)}
                placeholder="200"
                className="w-full px-3.5 py-2 rounded-xl glass-subtle text-xs sm:text-sm text-slate-900 dark:text-slate-100"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Stock Quantity
              </label>
              <input
                type="number"
                required
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                placeholder="25"
                className="w-full px-3.5 py-2 rounded-xl glass-subtle text-xs sm:text-sm text-slate-900 dark:text-slate-100"
              />
            </div>
          </div>

          <ImageUploadInput
            value={imageUrl}
            onChange={(url) => setImageUrl(url)}
            onImageKeyChange={(key) => { uploadedKeyRef.current = key; }}
            label="Product Image"
            placeholder="Upload file or enter product image link..."
          />
          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />
            <span className="text-[10px] uppercase tracking-wider text-slate-400">or</span>
            <div className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />
          </div>
          <button
            type="button"
            onClick={openAiModal}
            aria-label="Create product image with AI"
            className="w-full inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold text-brand-700 dark:text-brand-300 bg-brand-50 dark:bg-brand-950/40 hover:bg-brand-100 dark:hover:bg-brand-950/70 border border-brand-100 dark:border-brand-900/50 transition-colors cursor-pointer"
          >
            <Wand2 className="w-3.5 h-3.5" />
            Create with Image AI
          </button>

          <div className="space-y-3 pt-1">
            <div className="flex items-center gap-3">
              <div className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />
              <span className="text-[10px] uppercase tracking-wider text-slate-400">Website listing</span>
              <div className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                placeholder="What the customer is buying, in the florist's own words. Used on the product page and in search results."
                className="w-full px-3.5 py-2 rounded-xl glass-subtle text-xs sm:text-sm text-slate-900 dark:text-slate-100 resize-y"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                What's included
              </label>
              <textarea
                value={whatsIncluded}
                onChange={(e) => setWhatsIncluded(e.target.value)}
                rows={4}
                placeholder={'One item per line, e.g.\n50 fresh long-stemmed roses\nDelicate gypsophila accents\nSignature wrap & ribbon'}
                className="w-full px-3.5 py-2 rounded-xl glass-subtle text-xs sm:text-sm text-slate-900 dark:text-slate-100 resize-y"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
            <input
              type="checkbox"
              id="displayOnWebsite"
              checked={displayOnWebsite}
              onChange={(e) => setDisplayOnWebsite(e.target.checked)}
              className="w-4 h-4 rounded text-brand-600 focus:ring-brand-500 accent-brand-600"
            />
            <label htmlFor="displayOnWebsite" className="text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer">
              Display on website
            </label>
          </div>

          <div className="pt-3 flex justify-end gap-2 border-t border-slate-200/50 dark:border-white/5">
            <button
              type="button"
              onClick={closeModal}
              className="px-4 py-2 rounded-xl text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 cursor-pointer"
            >
              Cancel
            </button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-brand-700 hover:bg-brand-600 shadow-md shadow-brand-500/20 cursor-pointer"
            >
              {editingProduct ? 'Save Changes' : 'Save Product'}
            </motion.button>
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={isAiOpen}
        onClose={closeAiModal}
        title="Generate Product Image"
        subtitle="Describe your product and AI will create a professional product image for you."
        maxWidth="max-w-2xl"
      >
        {aiLoading ? (
          <div className="py-16 text-center">
            <Loader2 className="w-7 h-7 animate-spin text-brand-600 mx-auto mb-3" />
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">Creating your product image...</p>
            <p className="text-xs text-slate-400 mt-1">This can take a moment.</p>
          </div>
        ) : aiPreview ? (
          <div className="space-y-4">
            <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800">
              <img src={aiPreview.imageData} alt="Generated product preview" className="w-full max-h-[55dvh] object-contain" />
            </div>
            <div className="flex flex-col-reverse sm:flex-row justify-end gap-2">
              <button type="button" onClick={closeAiModal} className="px-4 py-2 rounded-xl text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 cursor-pointer">Cancel</button>
              <button type="button" onClick={generateProductImage} className="px-4 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 cursor-pointer">Generate Again</button>
              <button type="button" onClick={useGeneratedImage} className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-brand-700 hover:bg-brand-600 cursor-pointer">Use This Image</button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Product Description</label>
              <textarea value={aiPrompt} onChange={(e) => setAiPrompt(e.target.value)} maxLength={1200} rows={5} placeholder="A premium black leather men's wallet with a minimalist design..." className="w-full px-3.5 py-2.5 rounded-xl glass-subtle text-xs sm:text-sm text-slate-900 dark:text-slate-100 resize-y" />
              <p className="text-[10px] text-slate-400 text-right mt-1">{aiPrompt.length}/1200</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Style<select value={aiStyle} onChange={(e) => setAiStyle(e.target.value)} className="mt-1 w-full px-2.5 py-2 rounded-xl glass-subtle text-xs font-normal"><option>Clean studio product photography</option><option>Luxury editorial photography</option><option>Natural lifestyle photography</option></select></label>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Background<select value={aiBackground} onChange={(e) => setAiBackground(e.target.value)} className="mt-1 w-full px-2.5 py-2 rounded-xl glass-subtle text-xs font-normal"><option>White background</option><option>Soft neutral background</option><option>Dark studio background</option></select></label>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Aspect ratio<select value={aiAspectRatio} onChange={(e) => setAiAspectRatio(e.target.value)} className="mt-1 w-full px-2.5 py-2 rounded-xl glass-subtle text-xs font-normal"><option value="1:1">Square (1:1)</option><option value="4:5">Portrait (4:5)</option><option value="16:9">Landscape (16:9)</option></select></label>
            </div>
            <button type="button" onClick={generateProductImage} disabled={!aiPrompt.trim()} className="w-full px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-brand-700 hover:bg-brand-600 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed">Generate Image</button>
          </div>
        )}
        {aiError && <p className="mt-3 text-xs font-semibold text-rose-600 dark:text-rose-400">{aiError}</p>}
      </Modal>

      {/* Product Details Modal */}
      <Modal
        isOpen={!!viewingProduct}
        onClose={() => setViewingProduct(null)}
        title={viewingProduct?.name || 'Product Details'}
        subtitle={viewingProduct ? `${viewingProduct.category} • SKU ${viewingProduct.sku}` : undefined}
        maxWidth="max-w-lg"
      >
        {viewingProduct && (
          <div className="space-y-5">
            <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800">
              {viewingProduct.imageUrl ? (
                <img src={viewingProduct.imageUrl} alt={viewingProduct.name} className="w-full h-64 object-contain" />
              ) : (
                <div className="h-40 flex flex-col items-center justify-center gap-2 text-slate-400">
                  <Package className="w-8 h-8" />
                  <span className="text-xs font-medium">No image yet</span>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Price</p>
                <p className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">
                  R{viewingProduct.price.toLocaleString()}
                </p>
                {viewingProduct.costPrice != null && viewingProduct.costPrice > 0 && (
                  <p className="text-[11px] text-slate-400 mt-0.5">Unit cost: R{viewingProduct.costPrice.toLocaleString()}</p>
                )}
              </div>
              <span className={`text-[11px] font-bold px-2.5 py-1 rounded-md ${getStockLabel(viewingProduct.stock).class}`}>
                {getStockLabel(viewingProduct.stock).label}
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400">
                {viewingProduct.category}
              </span>
              {viewingProduct.displayOnWebsite && (
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400">
                  Displayed on website
                </span>
              )}
            </div>

            <div className="pt-4 flex flex-col-reverse sm:flex-row justify-end gap-2 border-t border-slate-200/50 dark:border-white/5">
              <button
                type="button"
                onClick={() => setViewingProduct(null)}
                className="px-4 py-2 rounded-xl text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => { const product = viewingProduct; setViewingProduct(null); if (product) openEditModal(product); }}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-brand-700 hover:bg-brand-600 cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5 max-md:h-5 max-md:w-5" />
                Edit Product
              </button>
            </div>
          </div>
        )}
      </Modal>
     </div>
   );
 };
